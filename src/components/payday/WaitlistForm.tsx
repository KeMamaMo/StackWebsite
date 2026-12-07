import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { countryCodes, destinations, parseWaitlistSignup, referralPattern, roles } from '../../../shared/waitlist'

const storageKey = 'weft_share_code'

function savedReferral() {
  try {
    const code = localStorage.getItem(storageKey)
    return code && referralPattern.test(code) ? code : null
  } catch {
    return null
  }
}

function Options({ legend, name, options }: {
  legend: string
  name: string
  options: ReadonlyArray<readonly [string, string]>
}) {
  return (
    <fieldset className={`waitlist-options waitlist-options--${name}`}>
      <legend>{legend}</legend>
      <div>
        {options.map(([value, label], index) => (
          <label key={value}>
            <input type="radio" name={name} value={value} defaultChecked={index === 0} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function shareUrl(code: string) {
  const link = new URL('/', window.location.origin)
  link.searchParams.set('ref', code)
  const text = `I joined the Weft waitlist for sending money from South Africa to EcoCash wallets in Zimbabwe. Join with my link: ${link}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export default function WaitlistForm() {
  const [joined, setJoined] = useState(savedReferral)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const activeRequest = useRef<AbortController | null>(null)
  const confirmation = useRef<HTMLHeadingElement>(null)
  const focusConfirmation = useRef(false)

  useEffect(() => () => activeRequest.current?.abort(), [])
  useLayoutEffect(() => {
    if (joined && focusConfirmation.current) {
      confirmation.current?.focus()
      focusConfirmation.current = false
    }
  }, [joined])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (activeRequest.current) return

    const form = new FormData(event.currentTarget)
    const data = {
      firstName: form.get('firstName'),
      countryCode: form.get('countryCode'),
      phone: form.get('phone'),
      sendTo: form.get('sendTo'),
      role: form.get('role'),
      consent: form.has('consent'),
      referredBy: new URLSearchParams(window.location.search).get('ref'),
    }
    if (!parseWaitlistSignup(data)) {
      setError('Please check your WhatsApp number, including the country code, and try again.')
      return
    }

    const controller = new AbortController()
    activeRequest.current = controller
    setError('')
    setSending(true)

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
      })
      const result = await response.json().catch(() => null) as { error?: string; referralCode?: string } | null
      const code = result?.referralCode
      if (!response.ok || !code || !referralPattern.test(code)) {
        setError(result?.error || 'The waitlist is unavailable right now. Please try again later.')
        return
      }

      focusConfirmation.current = true
      setJoined(code)
      try {
        localStorage.setItem(storageKey, code)
      } catch {
        // The signup has already been saved by the server.
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setError(error instanceof Error && error.name === 'TimeoutError'
          ? 'The waitlist took too long to respond. Please try again.'
          : 'We couldn’t reach the waitlist. Please check your connection and try again.')
      }
    } finally {
      activeRequest.current = null
      setSending(false)
    }
  }

  if (joined) {
    return (
      <section className="waitlist-card waitlist-confirmation" aria-labelledby="waitlist-confirmation">
        <p className="payday-label">Early access</p>
        <h2 id="waitlist-confirmation" tabIndex={-1} ref={confirmation}>You’re on the list.</h2>
        <p>We’ll message you on WhatsApp when the pilot opens.</p>
        <a className="payday-button" href={shareUrl(joined)} target="_blank" rel="noreferrer">
          Share on WhatsApp
        </a>
      </section>
    )
  }

  return (
    <form className="waitlist-card" aria-label="Join the waitlist" onSubmit={submit} onChange={() => setError('')} aria-busy={sending}>
      <fieldset className="waitlist-fields" disabled={sending}>
        <div className="waitlist-contact">
          <div className="waitlist-field">
            <label htmlFor="waitlist-name">First name</label>
            <input id="waitlist-name" name="firstName" autoComplete="given-name" placeholder="First name" maxLength={60} required />
          </div>
          <div className="waitlist-field">
            <label htmlFor="waitlist-phone">WhatsApp number</label>
            <div className="waitlist-phone-field">
              <select name="countryCode" aria-label="WhatsApp country code" defaultValue="+27">
                {countryCodes.map(([code, country]) => (
                  <option key={code} value={code} label={code}>{country} ({code})</option>
                ))}
              </select>
              <input id="waitlist-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="71 234 5678" maxLength={24} required />
            </div>
          </div>
        </div>

        <Options legend="Where do you send money?" name="sendTo" options={destinations} />
        <Options legend="I am a…" name="role" options={roles} />

        <label className="waitlist-consent">
          <input type="checkbox" name="consent" required />
          <span>I agree to receive WhatsApp messages from Weft about early access.</span>
        </label>

        {error && <p className="waitlist-error" role="alert">{error}</p>}
        <div className="waitlist-actions">
          <button className="payday-button" type="submit">{sending ? 'Joining…' : 'Join the waitlist'}</button>
          <p>We’ll message you on WhatsApp when the pilot opens. No documents needed to join.</p>
        </div>
      </fieldset>
    </form>
  )
}
