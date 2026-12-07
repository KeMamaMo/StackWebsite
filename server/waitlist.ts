import { randomInt } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { parseWaitlistSignup, referralPattern } from '../shared/waitlist.ts'

const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const requestWindow = 10 * 60 * 1000

type ServerEnv = Record<string, string | undefined>

function sendJson(response: ServerResponse, status: number, data: unknown) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(JSON.stringify(data))
}

async function readSignup(request: IncomingMessage) {
  let body = ''
  request.setEncoding('utf8')
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    body += chunk
    if (Buffer.byteLength(body) > 4096) return null
  }
  return parseWaitlistSignup(JSON.parse(body))
}

async function saveSignup(signup: NonNullable<ReturnType<typeof parseWaitlistSignup>>, env: ServerEnv) {
  const url = new URL('/rest/v1/waitlist_signups', env.SUPABASE_URL)
  const key = env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY
  const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (!key || (url.protocol !== 'https:' && !(isLocal && url.protocol === 'http:'))) {
    throw new Error('Invalid Supabase configuration')
  }

  const headers = new Headers({ apikey: key, Accept: 'application/json' })
  if (!key.startsWith('sb_secret_')) headers.set('Authorization', `Bearer ${key}`)
  const signal = AbortSignal.timeout(8000)
  const lookupUrl = new URL(url)
  lookupUrl.search = new URLSearchParams({
    select: 'referral_code',
    whatsapp_number: `eq.${signup.whatsappNumber}`,
    limit: '1',
  }).toString()

  async function findCode() {
    const response = await fetch(lookupUrl, { headers, signal, redirect: 'error' })
    if (!response.ok) throw new Error(`Supabase lookup failed (${response.status})`)
    const rows = await response.json() as Array<{ referral_code: string }>
    const code = rows[0]?.referral_code
    return code && referralPattern.test(code) ? code : undefined
  }

  const existingCode = await findCode()
  if (existingCode) return existingCode

  const insertHeaders = new Headers(headers)
  insertHeaders.set('Content-Type', 'application/json')
  insertHeaders.set('Prefer', 'return=minimal')
  for (let attempt = 0; attempt < 3; attempt++) {
    const referralCode = Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('')
    const response = await fetch(url, {
      method: 'POST',
      headers: insertHeaders,
      signal,
      redirect: 'error',
      body: JSON.stringify({
        first_name: signup.firstName,
        whatsapp_number: signup.whatsappNumber,
        send_to: signup.sendTo,
        send_city: '',
        paid_by: '',
        send_method: '',
        role: signup.role,
        consent: true,
        referral_code: referralCode,
        referred_by: signup.referredBy === referralCode ? null : signup.referredBy,
      }),
    })
    if (response.ok) return referralCode
    const conflict = response.status === 409
      ? await response.json() as { code?: string }
      : null
    if (conflict?.code !== '23505') {
      throw new Error(`Supabase insert failed (${response.status})`)
    }
    const duplicateCode = await findCode()
    if (duplicateCode) return duplicateCode
  }
  throw new Error('Could not allocate a referral code')
}

export function createWaitlistHandler(
  env: ServerEnv,
  getClientAddress = (request: IncomingMessage) => request.socket.remoteAddress,
) {
  const limits = new Map<string, { attempts: number; resetAt: number }>()
  let sweepAt = 0

  return async (request: IncomingMessage, response: ServerResponse) => {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      return sendJson(response, 405, { error: 'Method not allowed.' })
    }
    if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
      return sendJson(response, 415, { error: 'Please submit the waitlist form.' })
    }
    if (!env.SUPABASE_URL || !(env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY)) {
      return sendJson(response, 503, { error: 'The waitlist is unavailable right now. Please try again later.' })
    }

    const now = Date.now()
    if (now >= sweepAt) {
      for (const [address, entry] of limits) {
        if (entry.resetAt <= now) limits.delete(address)
      }
      sweepAt = now + requestWindow
    }
    const address = getClientAddress(request) ?? 'unknown'
    const bucket = limits.get(address)
    if (!bucket || bucket.resetAt <= now) {
      if (limits.size >= 10000) return sendJson(response, 429, { error: 'The waitlist is busy. Please try again later.' })
      limits.set(address, { attempts: 1, resetAt: now + requestWindow })
    } else if (bucket.attempts >= 30) {
      response.setHeader('Retry-After', Math.ceil((bucket.resetAt - now) / 1000))
      return sendJson(response, 429, { error: 'Too many requests. Please try again in a few minutes.' })
    } else {
      bucket.attempts++
    }

    const signup = await readSignup(request).catch(() => null)
    if (!signup) return sendJson(response, 400, { error: 'Check your details and agree to WhatsApp updates.' })

    try {
      const referralCode = await saveSignup(signup, env)
      return sendJson(response, 200, { referralCode })
    } catch (error) {
      console.error('Waitlist request failed:', error instanceof Error ? error.name : 'Unknown error')
      return sendJson(response, 503, { error: 'We couldn’t save your signup. Please try again shortly.' })
    }
  }
}
