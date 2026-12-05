import ProductExplorer from '../ProductExplorer'

export default function Hero({ onContact }: { onContact: () => void }) {
  return (
    <div className="border-b border-weft-line">
      <section
        id="product"
        aria-labelledby="hero-heading"
        className="weft-frame grid items-center gap-[clamp(35px,4.7vw,76px)] py-[clamp(50px,5.8vw,88px)] min-[821px]:grid-cols-[minmax(0,0.91fr)_minmax(0,1.09fr)] max-[820px]:gap-[27px] max-[820px]:py-9 max-[450px]:gap-[22px] max-[450px]:pt-[31px]"
      >
        <div className="max-w-[680px]">
          <h1
            id="hero-heading"
            className="mb-[18px] text-[clamp(48px,4.58vw,68px)] leading-[1.01] font-[540] tracking-[-0.066em] text-balance max-[820px]:text-[clamp(42px,7.7vw,64px)]"
          >
            Launch financial products{' '}
            <span className="text-[#09643a]">without building a fintech team.</span>
          </h1>
          <p className="mb-[11px] text-[clamp(24px,2.15vw,32px)] leading-[1.15] font-[555] tracking-[-0.047em]">
            One API &amp; MCP.
          </p>
          <p className="max-w-[44ch] text-[clamp(16px,1.2vw,18px)] leading-[1.55] tracking-[-0.026em] text-pretty text-[#42554a]">
            We handle onboarding, provider contracts and compliance checks for
            payments and credit. We chase missing documents and follow up with
            providers. You keep the customer relationship.
          </p>
          <div className="mt-[25px] flex flex-wrap items-center gap-[15px] max-[820px]:mt-[17px]">
            <button type="button" className="weft-cta" onClick={onContact}>
              Plan your launch <span aria-hidden="true">↓</span>
            </button>
            <a className="weft-link" href="/weft-docs.html">
              Developer guide <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <ProductExplorer />
      </section>
    </div>
  )
}