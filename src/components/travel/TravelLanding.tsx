import EarlyAccess from './EarlyAccess'
import WalletPreview from './WalletPreview'
import './travel-landing.css'

const paymentMethods = [
  'M-Pesa tills', 'Paybills', 'Phone numbers', 'Cash at agents',
  'Cash at the shop till', 'Instant rand payments', 'Local wallets in Zimbabwe',
  'Leftovers sent home',
]

const payments = [
  {
    country: 'Kenya',
    title: 'M-Pesa tills and Paybills',
    copy: 'Shops, markets and bills. Type the number and see the name before you pay.',
    theme: 'dark',
    preview: <div className="travel-till-digits">{'543210'.split('').map((digit) => <span key={digit}>{digit}</span>)}</div>,
  },
  {
    country: 'Kenya',
    title: 'Phone numbers',
    copy: 'Drivers, guides and small traders who take payment straight to their phone.',
    preview: (
      <div className="travel-driver">
        <span className="travel-driver-initials">JM</span>
        <span><strong>Joseph · driver</strong><small>0712 345 •••</small></span>
      </div>
    ),
  },
  {
    country: 'Kenya',
    title: 'Cash at an agent',
    copy: 'Withdraw at the agents on every street, with a code and your passport.',
    preview: (
      <div className="travel-agent-code">
        <small>Agent withdrawal code</small>
        <strong>48 21 93</strong>
        <small>Valid for 30 minutes</small>
      </div>
    ),
  },
  {
    country: 'South Africa',
    title: 'Cash at the shop till',
    copy: 'Get rand at the supermarket counter, the way locals do, without an SA bank account.',
    preview: (
      <div className="travel-barcode">
        <svg width="88" height="54" viewBox="0 0 88 54">
          <path fill="currentColor" d="M0 0h3v54H0zm6 0h1v54H6zm4 0h4v54h-4zm7 0h2v54h-2zm5 0h1v54h-1zm4 0h3v54h-3zm6 0h1v54h-1zm4 0h4v54h-4zm7 0h2v54h-2zm5 0h3v54h-3zm6 0h1v54h-1zm4 0h2v54h-2zm5 0h4v54h-4zm7 0h1v54h-1zm4 0h3v54h-3zm6 0h2v54h-2zm5 0h1v54h-1z" />
        </svg>
        <strong>R500</strong>
      </div>
    ),
  },
  {
    country: 'South Africa',
    title: 'Instant local payments',
    copy: 'Pay people and small sellers in rand, instantly, from your wallet.',
    preview: (
      <div className="travel-instant">
        <strong>R250</strong>
        <svg width="40" height="16" viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path className="wf-dash" d="M2 8 H34" />
          <path d="m30 3 6 5-6 5" />
        </svg>
        <span>Received in seconds</span>
      </div>
    ),
  },
  {
    country: 'Zimbabwe',
    title: 'Local wallets and merchants',
    copy: 'Pay the way Zimbabwe pays, without carrying cash across the border.',
    theme: 'navy',
    preview: <strong className="travel-cash-bag">No cash bag<br />at the border.</strong>,
  },
]

const steps = [
  ['Verify once', 'Your passport and a selfie, checked in minutes. The same profile works for every trip.'],
  ['Open and fund your wallet', 'Pick your dates and load from home. You see the rate, the fee and exactly what you’ll get before you pay.'],
  ['Pay, then bring the rest home', 'Pay like a local while you’re there. When you leave, what’s left goes back to your bank.'],
]

const moments = [
  ['You land', 'Pay your driver within minutes of walking out of arrivals.'],
  ['You need cash', 'Get it the local way: an agent in Kenya, a shop till in South Africa.'],
  ['You spend', 'Always know what you’ve spent, in your home currency.'],
  ['Something fails', 'Your money is held, you’re told, and you’re never charged twice.'],
  ['You go home', 'Unused money comes back, at a rate you see first.'],
]

const routes = [
  ['Leaving South Africa', 'Going to Kenya for work, a long holiday or family.', 'Fund in rand before you fly. Pay tills, phone numbers and agents in shillings. Bring the rest home.'],
  ['Coming to South Africa', 'Here to work, trade, shop, study or see family.', 'Get a rand wallet without an SA bank account. Pay like a local and get cash at the shop counter.'],
]

const routeCities = [
  { x: 140, y: 240, labelY: 280, name: 'Johannesburg', currency: 'ZAR' },
  { x: 560, y: 150, labelY: 196, name: 'Harare', currency: 'USD' },
  { x: 960, y: 70, labelY: 40, name: 'Nairobi', currency: 'KES' },
]

const assurances = [
  ['Licensed banks hold your money.', 'Weft never does.', 'M11 2 18 5v5.5c0 4.5-3 7.7-7 9.5-4-1.8-7-5-7-9.5V5z'],
  ['Bank-grade identity checks,', 'done once.', 'M6 5h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm4.5 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0zm2.5-1h3m-3 3h2'],
  ['Prices shown before you pay,', 'every time.', 'M19 11a8 8 0 1 0-16 0 8 8 0 1 0 16 0zm-8-4.5V11l3 2'],
  ['Your details are shared', 'only with your consent.', 'M7.5 9.5h7A2.5 2.5 0 0 1 17 12v4a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 5 16v-4a2.5 2.5 0 0 1 2.5-2.5zm0 0V7a3.5 3.5 0 0 1 7 0v2.5'],
]

function RouteMap() {
  return (
    <div className="travel-route-map">
      <svg viewBox="0 0 1100 300" role="img" aria-label="Routes between Johannesburg, Harare and Nairobi, in both directions">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path className="wf-dash" d="M140 240 C 330 120, 470 120, 560 150 M560 150 C 700 60, 860 50, 960 70" strokeWidth="2.5" />
          <path className="wf-dash" d="M140 240 C 420 300, 780 250, 960 70" stroke="#b8b8c2" strokeWidth="2" />
        </g>
        {routeCities.map(({ x, y, labelY, name, currency }) => (
          <g key={name}>
            <circle className="wf-pulse" cx={x} cy={y} r="10" fill="currentColor" opacity="0.4" />
            <circle cx={x} cy={y} r="8" fill="currentColor" />
            <text x={x} y={labelY} textAnchor="middle">{name} · {currency}</text>
          </g>
        ))}
      </svg>
      <ul className="travel-route-labels" aria-hidden="true">
        {routeCities.map(({ name, currency }) => <li key={name}>{name} <span>{currency}</span></li>)}
      </ul>
    </div>
  )
}

export default function TravelLanding() {
  return (
    <div className="travel-site" id="top">
      <a className="travel-skip" href="#main">Skip to content</a>
      <header className="travel-frame travel-header">
        <a className="travel-brand" href="#top">
          <img src="/weft-mark.svg" width="30" height="30" alt="" />
          weft
        </a>
        <nav aria-label="Main">
          <a href="#where">Where it works</a>
          <a href="#how">How it works</a>
          <a className="travel-button travel-button--nav" href="#access">Get early access</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="travel-frame travel-hero" aria-labelledby="travel-heading">
          <div className="travel-hero-copy">
            <p className="travel-availability wf-rise"><span aria-hidden="true" />Early access · South Africa, Kenya and Zimbabwe first</p>
            <h1 id="travel-heading" className="wf-rise">Land, and pay<br /> like a <em>local.</em></h1>
            <p className="travel-hero-intro wf-rise">The driver wants M-Pesa. The stall takes a till number. The counter gives cash. Weft gives you a local wallet before you go, so your money works the way the country does.</p>
            <div className="travel-actions wf-rise">
              <a className="travel-button" href="#access">Get early access</a>
              <a className="travel-button travel-button--secondary" href="#how">See how it works</a>
            </div>
            <p className="travel-bank-note">Weft is not a bank. Your money is held by licensed partner banks.</p>
          </div>
          <WalletPreview />
        </section>

        <div className="travel-payment-strip">
          <div className="wf-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {paymentMethods.map((method) => <li key={method}>{method}</li>)}
              </ul>
            ))}
          </div>
        </div>

        <section id="where" className="travel-where" aria-labelledby="where-heading">
          <div className="travel-frame travel-section">
            <div className="travel-section-intro">
              <h2 id="where-heading">Works where<br />cards stop.</h2>
              <p>Cards work at the hotel and the mall. Everyday life runs on numbers, codes and counters. Weft is built for those.</p>
            </div>
            <div className="travel-grid travel-payment-grid">
              {payments.map(({ country, title, copy, theme, preview }) => (
                <article className="travel-card travel-payment-card" data-theme={theme} key={title}>
                  <span className="travel-eyebrow">{country}</span>
                  <div aria-hidden="true">{preview}</div>
                  <div className="travel-card-copy">
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="travel-frame travel-section travel-how" aria-labelledby="how-heading">
          <div className="travel-section-intro">
            <h2 id="how-heading">Sorted before<br />you leave.</h2>
            <p>Three steps at home. Then you just pay.</p>
          </div>
          <ol className="travel-grid travel-step-grid" role="list">
            {steps.map(([title, copy], index) => (
              <li className="travel-card travel-step-card" key={title}>
                <span className="travel-step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="travel-moments" aria-labelledby="moments-heading">
          <div className="travel-frame travel-section">
            <div className="travel-section-intro">
              <h2 id="moments-heading">Five moments,<br />handled.</h2>
              <p>The same promise in every country, whichever local bank is behind it.</p>
            </div>
            <div className="travel-grid travel-moment-grid">
              {moments.map(([title, copy]) => (
                <article className="travel-card travel-moment-card" key={title}>
                  <h3 className="travel-eyebrow">{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="travel-frame travel-section" aria-labelledby="routes-heading">
          <h2 id="routes-heading">Both ways across<br />the border.</h2>
          <RouteMap />
          <div className="travel-grid travel-route-grid">
            {routes.map(([label, title, copy]) => (
              <article className="travel-card travel-route-card" key={label}>
                <span className="travel-eyebrow">{label}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <ul className="travel-grid travel-assurances" role="list">
            {assurances.map(([title, copy, icon]) => (
              <li key={title}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
                <p><strong>{title}</strong> {copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <EarlyAccess />
      </main>

      <footer id="privacy" className="travel-footer">
        <div className="travel-frame">
          <span className="travel-footer-brand">weft</span>
          <div className="travel-footer-copy">
            <p>Weft is building with licensed banking partners and is not a bank. We only use your details to contact you about early access and research, and you can ask us to delete them at any time.</p>
            <div>
              <a href="#privacy">Privacy notice</a>
              <a href="mailto:info@weft.cash">info@weft.cash</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
