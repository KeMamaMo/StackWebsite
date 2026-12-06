import TransferDemo from './TransferDemo'
import WaitlistForm from './WaitlistForm'
import './payday.css'

const steps = [
  ['Start with what they need', 'Want your family to receive US$20? See the total you’d pay in rand, including the fee, before you send.'],
  ['Check who gets it', 'Check the name on the EcoCash wallet before you pay, so you can spot a wrong number in time.'],
  ['Know when it’s in their wallet', 'Get a confirmation when the money reaches their EcoCash wallet. If it’s delayed, you’ll be able to ask a real person to check.'],
]

const questions = [
  {
    question: 'Can I send money today?',
    answer: 'Weft is preparing its first pilot. Join the waitlist and we’ll message you on WhatsApp when early access opens.',
  },
  {
    question: 'Can I use Weft on WhatsApp?',
    answer: 'We’re planning for you to start a transfer and check its status on WhatsApp. For now, join the waitlist and we’ll message you when the pilot opens.',
    share: true,
  },
  {
    question: 'How will my family receive the money?',
    answer: 'The first pilot is planned for US dollar transfers to EcoCash wallets in Zimbabwe. Your family will need an eligible EcoCash wallet.',
  },
  {
    question: 'Can I join if I send somewhere else?',
    answer: 'Yes. Choose where you usually send money when you sign up. We’re starting with Zimbabwe and using the waitlist to learn which routes people want next.',
  },
]

const shareMessage = 'Weft is building a way to send money from South Africa to EcoCash wallets in Zimbabwe. Join the waitlist at https://weft.cash/'
const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`

function Logo() {
  return (
    <span className="payday-logo">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 32 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M2.6 14.7C2.6 10.7 8.2 8.9 12.6 8.2S20.7 6.4 23.2 2" />
        <path d="M5.7 21.2C5.7 17.2 11.3 15.4 15.7 14.7S23.8 12.9 26.3 8.5" />
        <path d="M8.8 27.7C8.8 23.7 14.4 21.9 18.8 21.2S26.9 19.4 29.4 15" />
      </svg>
      weft
    </span>
  )
}

const whatsappUrl = import.meta.env.VITE_WHATSAPP_JOIN_URL || ''

export default function PaydayLanding() {
  return (
    <div className="payday-page">
      <header className="payday-header">
        <Logo />
        <nav className="header-nav" aria-label="Main">
          <a href="#demo">See how it works</a>
          <a className="header-cta" href="#join">Join the waitlist</a>
        </nav>
      </header>
      <main>
        <section className="payday-hero" aria-labelledby="payday-title">
          <div className="payday-copy">
            <p className="payday-label">Early access · South Africa to Zimbabwe</p>
            <h1 id="payday-title">Send home.<br /> <span>Know it landed.</span></h1>
            <p className="payday-intro">
              We’re building a way to send money from South Africa straight to your family’s EcoCash
              wallet in Zimbabwe. See what you’ll pay in rand, what they’ll get in US dollars, and
              when it reaches their wallet.
            </p>
          </div>
          <TransferDemo logo={<Logo />} />
          <div className="payday-join" id="join" tabIndex={-1}>
            <WaitlistForm />
            {/^https:\/\/(?:wa\.me|chat\.whatsapp\.com)\//.test(whatsappUrl) && (
              <a className="payday-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                Contact Weft on WhatsApp
              </a>
            )}
          </div>
        </section>

        <section className="pilot-section" aria-labelledby="pilot-title">
          <h2 className="pilot-section-title" id="pilot-title">What we’re building for your first send</h2>
          <div className="payday-steps">
            {steps.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="payday-trust" aria-label="How your money is held">
          <h2>Licensed partners handle your money.</h2>
        </section>

        <section className="payday-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Questions about early access</h2>
          {questions.map(({ question, answer, share }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
              {share && (
                <p>
                  <a href={shareUrl} target="_blank" rel="noopener noreferrer">Share the waitlist on WhatsApp</a>
                </p>
              )}
            </details>
          ))}
        </section>
      </main>

      <footer className="payday-footer">
        <p>
          Weft is in development. The screen, rates and names are illustrative. Joining the waitlist
          does not open an account or move money.
        </p>
        <p>
          Weft uses your signup details to manage early access and contact you on WhatsApp.
          Contact <a href="mailto:info@weft.cash">info@weft.cash</a> to ask us to remove your details.
        </p>
        <p>© {new Date().getFullYear()} Weft · weft.cash</p>
      </footer>
    </div>
  )
}
