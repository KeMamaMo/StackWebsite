import { isIP } from 'node:net'
import { createWaitlistHandler } from '../server/waitlist.ts'

export default createWaitlistHandler(process.env, (request) => {
  const forwardedAddress = request.headers['x-vercel-forwarded-for']
  return typeof forwardedAddress === 'string' && isIP(forwardedAddress)
    ? forwardedAddress
    : request.socket.remoteAddress
})
