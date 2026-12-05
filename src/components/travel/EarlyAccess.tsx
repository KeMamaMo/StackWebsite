import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

const audiences = [
  ['out', 'Travelling from SA'],
  ['work', 'From Zim, Moz or Malawi, living in SA'],
  ['visit', 'Visiting SA'],
  ['study', 'Studying across borders'],
  ['other', 'Something else'],
] as const

const esimOptions = [
  ['yes', 'Yes'],
  ['sometimes', 'Sometimes'],
  ['no', 'No'],
] as const

const contactEmail = 'info@weft.cash'
const signupSubject = 'Weft early access request'

function Choices({ legend, name, options }: {
  legend: string
  name: string
  options: ReadonlyArray<readonly [string, string]>
}) {
  return (
    <fieldset className="travel-choices">
      <legend>{legend}</legend>
      <div>
        {options.map(([value, label]) => (
          <label key={value}>
            <input type="radio" name={name} value={value} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function EarlyAccess() {
  const [error, setError] = useState('')
  const [emailFallback, setEmailFallback] = useState('')
  const [sending, setSending] = useState(false)
  const [signup, setSignup] = useState<{ name: string; chat: boolean } | null>(null)
  const request = useRef<AbortController | null>(null)
  const confirmation = useRef<HTMLDivElement>(null)

  useEffect(() => () => request.current?.abort(), [])
  useEffect(() => {
    if (signup) confirmation.current?.focus()
  }, [signup])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (request.current || signup) return

    const data = new FormData(event.currentTarget)
    if (data.get('_honey')) return

    const name = String(data.get('first_name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const audience = audiences.find(([value]) => value === data.get('audience'))
    const chat = data.has('chat')

    if (!name) return setError('Please add your first name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please check your email address.')
    if (!audience) return setError('Please choose what best describes you.')
    if (!data.has('consent')) return setError('Please agree to be contacted so we can reach you.')

    const place = String(data.get('place') ?? '').trim()
    const esim = esimOptions.find(([value]) => value === data.get('esim'))?.[1] ?? ''
    const chatPreference = chat ? 'Yes' : 'No'
    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 30000)
    setError('')
    setSending(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        body: new URLSearchParams({
          first_name: name,
          email,
          audience: audience[1],
          place,
          esim,
          chat: chatPreference,
          consent: 'Yes',
          _honey: '',
          _replyto: email,
          _subject: signupSubject,
          _template: 'table',
        }),
      })

      const result = await response.json()
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('Early access request was not accepted')
      }
      setSignup({ name, chat })
    } catch {
      const emailBody = [
        `First name: ${name}`,
        `Email: ${email}`,
        `Which best describes you? ${audience[1]}`,
        `Where to, or where from? ${place}`,
        `Do you buy an eSIM before you travel? ${esim}`,
        `Happy to chat: ${chatPreference}`,
        'I agree that Weft may contact me about early access and research.',
      ].join('\r\n')
      setEmailFallback(`mailto:${contactEmail}?subject=${encodeURIComponent(signupSubject)}&body=${encodeURIComponent(emailBody)}`)
      setError(controller.signal.aborted
        ? 'The signup service took too long to respond.'
        : 'We couldn’t send your request.')
    } finally {
      window.clearTimeout(timeout)
      request.current = null
      setSending(false)
    }
  }

  return (
    <section id="access" className="travel-access" aria-labelledby="access-heading">
      <div className="travel-frame travel-section travel-access-layout">
        <div className="travel-access-intro">
          <h2 id="access-heading">Get early<br />access.</h2>
          <p>We’re building Weft with our first users. Tell us who you are and where you’re going, and we’ll be in touch.</p>
          <div className="travel-chat-note">
            <span aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M3 4.5H15V12H9L5.5 14.5V12H3Z" />
              </svg>
            </span>
            <p>Tick the chat box and one of the founders will reach out personally.</p>
          </div>
        </div>

        <div className="travel-form-card">
          {signup ? (
            <div className="travel-confirmation wf-rise" ref={confirmation} tabIndex={-1}>
              <svg width="48" height="48" viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="20" fill="#1f2b4d" />
                <path d="m13.5 22.5 6 5.5 11-12" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3>You’re in, {signup.name}.</h3>
              <p>{signup.chat
                ? 'We’d love to hear your story. Expect a message from one of the founders soon.'
                : 'We’ll be in touch as soon as early access opens.'}</p>
            </div>
          ) : (
            <form onSubmit={submit} onChange={() => {
              setError('')
              setEmailFallback('')
            }} aria-busy={sending} noValidate>
              <fieldset className="travel-form-fields" disabled={sending}>
                <div className="travel-name-email">
                  <label className="travel-field">
                    First name
                    <input name="first_name" autoComplete="given-name" placeholder="Thandi" maxLength={80} required />
                  </label>
                  <label className="travel-field">
                    Email
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
                  </label>
                </div>

                <Choices legend="Which best describes you?" name="audience" options={audiences} />

                <label className="travel-field">
                  <span>Where to, or where from? <small>Optional</small></span>
                  <input name="place" placeholder="e.g. Nairobi in March, or Harare to Joburg" maxLength={200} />
                </label>

                <Choices legend="Do you buy an eSIM before you travel?" name="esim" options={esimOptions} />

                <div className="travel-checkboxes">
                  <label>
                    <input type="checkbox" name="chat" />
                    <span>Happy to chat for 15 minutes about how you handle money across borders.</span>
                  </label>
                  <div>
                    <label>
                      <input type="checkbox" name="consent" required />
                      <span>I agree that Weft may contact me about early access and research.</span>
                    </label>
                    <a href="#privacy">Privacy notice</a>
                  </div>
                </div>

                <div hidden>
                  <input name="_honey" tabIndex={-1} autoComplete="off" aria-label="Leave empty" />
                </div>

                <p className="travel-form-error" role="alert">{error}</p>
                {!sending && emailFallback && (
                  <a className="travel-email-fallback" href={emailFallback}>
                    Open your email app with this request
                  </a>
                )}
                <button type="submit" className="travel-button">{sending ? 'Sending…' : 'Request early access'}</button>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
