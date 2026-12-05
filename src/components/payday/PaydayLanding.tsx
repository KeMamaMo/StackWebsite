import WaitlistForm from './WaitlistForm'
import './payday.css'

const steps = [
  ['Get paid', 'Wages straight in, or cash in at a Weft agent.'],
  ['See what lands', 'The rate and the name are checked before you pay.'],
  ['Know it landed', 'We confirm it’s arrived, so nobody makes a wasted trip.'],
]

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

function PhonePreview() {
  return (
    <div
      className="payday-phone"
      role="img"
      aria-label="Illustrative Weft transfer preview. You send 1,200 rand. Mama gets 65 dollars and 68 cents. Wallet name checked. Landed at 10:24."
    >
      <div aria-hidden="true">
        <div className="payday-phone-bar"><span>9:41</span><span>100%</span></div>
        <Logo />
        <p className="payday-label">Send home</p>
        <p className="payday-phone-receives">Mama gets</p>
        <strong className="payday-phone-amount">$65.68</strong>
        <p className="payday-phone-sends">You send <strong>R1,200</strong></p>
        <div className="payday-phone-recipient">
          <p>Wallet name checked</p>
          <strong>Grace Ncube</strong>
        </div>
        <p className="payday-phone-status">Landed · 10:24</p>
        <p className="payday-label payday-phone-caption">Preview · illustrative</p>
      </div>
    </div>
  )
}

const whatsappUrl = import.meta.env.VITE_WHATSAPP_JOIN_URL || ''

export default function PaydayLanding() {
  return (
    <div className="payday-page">
      <header className="payday-header"><Logo /></header>
      <main>
        <section className="payday-hero" aria-labelledby="payday-title">
          <div className="payday-copy">
            <p className="payday-label">Early access</p>
            <h1 id="payday-title">Send home.<br /> Know it landed.</h1>
            <p className="payday-intro">
              Get paid in South Africa and send to family in Zimbabwe or Mozambique.
              See exactly what they get before you pay.
            </p>
            <div className="payday-join">
              <WaitlistForm />
              {/^https:\/\/(?:wa\.me|chat\.whatsapp\.com)\//.test(whatsappUrl) && (
                <a className="payday-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Contact Weft on WhatsApp
                </a>
              )}
            </div>
          </div>
          <div className="payday-preview"><PhonePreview /></div>
        </section>

        <section className="payday-steps" aria-label="From payday to home">
          {steps.map(([title, description], index) => (
            <article key={title}>
              <p className="payday-label" aria-hidden="true">0{index + 1}</p>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="payday-trust" aria-label="How your money is held">
          <h2>Weft never holds your money.<br /> Licensed partners do.</h2>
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
