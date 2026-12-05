import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

const fieldStyle =
  'w-full min-w-0 rounded border border-[#c5d6ca] bg-white px-3 py-2.5 text-base font-normal text-[#183022] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-weft-green'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const request = useRef<AbortController | null>(null)
  const feedback = useRef<HTMLParagraphElement>(null)

  useEffect(() => () => request.current?.abort(), [])

  useEffect(() => {
    if (status === 'success') feedback.current?.focus()
  }, [status])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (request.current || status === 'success') return

    const data = new FormData(event.currentTarget)
    const company = String(data.get('company') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const description = String(data.get('description') ?? '').trim()

    if (data.get('_honey')) return

    if (!company || !email || !description) {
      setStatus('error')
      return
    }

    const controller = new AbortController()
    request.current = controller
    const timeout = window.setTimeout(() => controller.abort(), 30000)
    setStatus('sending')

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@weft.cash', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          company,
          email,
          description,
          _honey: '',
          _replyto: email,
          _subject: 'Weft platform launch enquiry',
          _template: 'table',
        }),
      })

      const result = await response.json()
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('Enquiry was not accepted')
      }

      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      window.clearTimeout(timeout)
      request.current = null
    }
  }

  return (
    <section
      id="launch"
      aria-labelledby="launch-heading"
      className="border-t border-[#24442f] bg-[#10291d] text-[#f2faf3]"
    >
      <div
        id="contact"
        className="weft-frame grid gap-[clamp(32px,8vw,130px)] py-[clamp(52px,6.7vw,100px)] min-[761px]:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]"
      >
        <div>
          <h2
            id="launch-heading"
            tabIndex={-1}
            className="max-w-[13ch] text-[clamp(38px,4.6vw,68px)] leading-[1.025] font-[520] tracking-[-0.065em] text-balance"
          >
            Plan your launch.
          </h2>
          <p className="mt-[18px] max-w-[40ch] leading-relaxed text-[#c6d8cb]">
            We’ll show you what you can launch for your customers in two weeks.
          </p>
          <p className="mt-7 max-w-[40ch] border-t border-[#3b5644] pt-[18px] text-[15px]">
            <strong>No setup fee.</strong> You pay only when money moves.
          </p>
        </div>

        <div>
          <form
            className={status === 'success' ? 'hidden' : 'grid gap-4'}
            onSubmit={submit}
            onChange={() => {
              if (status === 'error') setStatus('idle')
            }}
            aria-busy={status === 'sending'}
          >
            <fieldset disabled={status === 'sending'} className="grid min-w-0 gap-4">
              <div className="grid gap-3.5 min-[521px]:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-semibold">
                  Platform name
                  <input
                    className={fieldStyle}
                    name="company"
                    autoComplete="organization"
                    maxLength={120}
                    required
                  />
                </label>

                <label className="grid gap-1.5 text-sm font-semibold">
                  Work email
                  <input
                    className={fieldStyle}
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-sm font-semibold">
                Who are your customers, and what do you want to offer?
                <textarea
                  className={`${fieldStyle} min-h-[95px] resize-y`}
                  name="description"
                  rows={3}
                  maxLength={1600}
                  required
                />
              </label>

              <div className="sr-only" aria-hidden="true">
                <input
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-label="Leave empty"
                />
              </div>

              <button
                type="submit"
                className="weft-cta justify-self-start disabled:opacity-60"
              >
                Request a launch plan <span aria-hidden="true">→</span>
              </button>
            </fieldset>
          </form>

          <p
            ref={feedback}
            role="status"
            tabIndex={-1}
            className={status === 'idle' ? 'sr-only' : 'mt-3 rounded bg-white/10 p-3 text-sm'}
          >
            {status === 'sending' && 'Sending your enquiry…'}
            {status === 'success' && 'Enquiry accepted. Weft will follow up by email.'}
            {status === 'error' && (
              <>
                Check all three fields and try again, or{' '}
                <a className="underline" href="mailto:info@weft.cash">
                  email Weft directly
                </a>.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}