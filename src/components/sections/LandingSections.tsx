const onboarding = [
  ['Weft prepares the file', 'We find the right forms and collect missing documents.'],
  ['Your customer signs off', 'They decide whether to share their application.'],
  ['The provider decides', 'We submit the file and follow up for a decision.'],
]

const products = [
  ['Embedded credit', 'Live now. Offer eligible businesses working capital. Our SME lender reviews applications and sets the terms.', 'Try a credit application', 'credit'],
  ['Collections & settlement', 'Collect rand payments through licensed partners. Match each payment to an invoice and track it through settlement.', 'Trace a payment', 'collections'],
  ['Payouts', 'Preview how a transfer reaches its recipient. Payout initiation is planned.', 'Track a sample payout', 'payouts'],
]

const guides = [
  ['Credit consent', 'credit-assessments'],
  ['Payments API', 'payment-requests'],
  ['Connect via MCP', 'mcp'],
]

export default function LandingSections() {
  return (
    <>
      <section id="platform" aria-labelledby="platform-heading" className="border-b border-weft-line bg-weft-mint">
        <div className="weft-frame grid items-center gap-[clamp(28px,4vw,64px)] py-[clamp(32px,3.8vw,58px)] min-[901px]:grid-cols-[minmax(195px,0.72fr)_minmax(0,2fr)]">
          <div>
            <h2 id="platform-heading" className="text-[clamp(26px,2.5vw,38px)] leading-[1.07] font-[545] tracking-[-0.052em]">
              Business onboarding
            </h2>
            <a className="weft-link" href="/weft-workspace.html">
              View workspace <span aria-hidden="true">→</span>
            </a>
          </div>
          <ol className="grid gap-4 min-[571px]:grid-cols-3">
            {onboarding.map(([title, copy], index) => (
              <li key={title} className="relative pl-6 min-[571px]:pt-6 min-[571px]:pl-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-[5px] left-0 size-[11px] rounded-full border-2 border-[#157245] min-[571px]:top-0 ${index === 0 ? 'bg-weft-green' : 'bg-weft-mint'}`}
                />
                {index < onboarding.length - 1 && (
                  <span aria-hidden="true" className="absolute top-[13px] left-[5px] h-full w-px bg-[#a2b9a9] min-[571px]:top-[5px] min-[571px]:left-[11px] min-[571px]:h-px min-[571px]:w-full" />
                )}
                <h3 className="text-[17px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-1 max-w-[28ch] text-[15px] leading-[1.46] text-[#4d6354]">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="coverage" aria-labelledby="coverage-heading" className="weft-frame py-[clamp(42px,5.5vw,82px)]">
        <h2 id="coverage-heading" className="mb-[clamp(22px,2.5vw,36px)] text-[clamp(35px,4.3vw,62px)] leading-[1.05] font-[535] tracking-[-0.06em]">
          Products in South Africa
        </h2>
        <ul className="border-t-2 border-[#1b4731]">
          {products.map(([title, copy, label, anchor]) => (
            <li key={anchor} className="grid items-center gap-2 border-b border-weft-line py-5 min-[701px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)_minmax(116px,0.55fr)] min-[701px]:gap-[clamp(20px,3vw,46px)]">
              <h3 className="text-[clamp(19px,1.75vw,26px)] leading-tight font-[575] tracking-[-0.044em]">{title}</h3>
              <p className="max-w-[54ch] text-[clamp(15px,1.15vw,17px)] leading-relaxed text-[#4d6354]">{copy}</p>
              <a className="weft-link min-[701px]:justify-self-end" href={`/weft-scenarios.html#${anchor}`}>
                {label} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="flex flex-wrap items-center gap-x-3 pt-3 text-[15px]">
          Planning a launch in Kenya?
          <a className="weft-link" href="#launch">
            Ask about availability <span aria-hidden="true">↓</span>
          </a>
        </p>
      </section>

      <section id="developers" className="border-t border-weft-line bg-weft-mint" aria-labelledby="developers-heading">
        <div className="weft-frame flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-[clamp(25px,2.8vw,42px)]">
          <h2 id="developers-heading" className="text-[clamp(24px,2vw,31px)] leading-tight font-[545] tracking-[-0.052em]">
            Developer guides
          </h2>
          <nav aria-label="Developer guides" className="flex flex-wrap gap-x-[clamp(17px,2.7vw,42px)]">
            {guides.map(([label, anchor]) => (
              <a className="weft-link" key={anchor} href={`/weft-docs.html#${anchor}`}>
                {label} <span aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}