import { useState } from 'react'
import type { FormEvent } from 'react'

const productTabs = ['Overview', 'Payments', 'Credit'] as const
const paymentTabs = ['REST API', 'Events', 'MCP tool'] as const

const field =
  'w-full min-w-0 rounded border border-[#52705c] bg-[#1d3628] px-2 py-2 font-mono text-sm text-white'

const action =
  'rounded bg-[#52e89a] px-3 py-2 text-xs font-semibold text-[#133422] hover:bg-[#86f4b6] disabled:bg-[#203729] disabled:text-[#b1c5b8]'

function Tabs<T extends string>({
  items,
  selected,
  select,
  prefix,
  label,
}: {
  items: readonly T[]
  selected: T
  select: (item: T) => void
  prefix: string
  label: string
}) {
  const dark = prefix === 'payment'

  return (
    <div
      role="tablist"
      aria-label={label}
      className={dark
        ? 'flex gap-5 border-b border-[#354b3f] px-5'
        : 'flex gap-1 bg-[#eef4ee] p-1.5'}
    >
      {items.map((item, index) => (
        <button
          key={item}
          id={`${prefix}-tab-${index}`}
          type="button"
          role="tab"
          aria-selected={selected === item}
          aria-controls={`${prefix}-panel-${index}`}
          tabIndex={selected === item ? 0 : -1}
          onClick={() => select(item)}
          onKeyDown={(event) => {
            const next = {
              ArrowRight: (index + 1) % items.length,
              ArrowLeft: (index + items.length - 1) % items.length,
              Home: 0,
              End: items.length - 1,
            }[event.key]

            if (next === undefined) return

            event.preventDefault()
            select(items[next])
            document.getElementById(`${prefix}-tab-${next}`)?.focus()
          }}
          className={dark
            ? 'min-h-11 border-b-2 border-transparent text-[13px] font-semibold text-[#b7c9be] aria-selected:border-[#52e89a] aria-selected:text-[#52e89a]'
            : 'min-h-[38px] flex-1 rounded-md text-[13px] font-semibold text-[#3c5644] hover:bg-white/60 aria-selected:bg-white aria-selected:text-[#0c3920] aria-selected:shadow-sm max-[820px]:min-h-11'}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

function Result({ title, status, summary, payload }: {
  title: string
  status: string
  summary: string
  payload: unknown
}) {
  const [json, setJson] = useState(false)

  return (
    <div className="min-h-[176px] border-t border-[#0d2117] bg-weft-mint px-5 py-3 text-[#294331]">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span>{title}</span>
        <div className="flex items-center gap-2">
          <span role="status" className="rounded border border-[#bdd9c3] bg-[#e3f3e7] px-1.5 py-1 font-mono text-[10px]">
            {status}
          </span>
          <button
            type="button"
            aria-pressed={json}
            className="min-h-8 border-l border-[#c5d4c8] pl-2 hover:underline"
            onClick={() => setJson(!json)}
          >
            {json ? 'Summary' : 'Full JSON'}
          </button>
        </div>
      </div>
      <pre tabIndex={0} className="max-h-[122px] overflow-auto text-xs leading-relaxed whitespace-pre-wrap wrap-anywhere">
        {json ? JSON.stringify(payload, null, 2) : summary}
      </pre>
    </div>
  )
}

type Payment = {
  id: string
  reference: string
  amount: number
  currency: 'ZAR'
  status: 'open' | 'paid'
  settlement_status: 'pending' | 'settled'
  events: { type: string; created_at: string }[]
}

const initialPayment: Payment = {
  id: 'pr_demo_1048',
  reference: 'INV-1048',
  amount: 845000,
  currency: 'ZAR',
  status: 'open',
  settlement_status: 'pending',
  events: [],
}

const zar = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
})

function paymentPayload(payment: Payment) {
  return {
    id: payment.id,
    merchant_id: 'biz_demo_001',
    reference: payment.reference,
    amount: payment.amount,
    currency: payment.currency,
    status: payment.status,
    settlement_status: payment.settlement_status,
  }
}

function paymentSummary(payment: Payment) {
  return [
    `ID          ${payment.id}`,
    `Reference   ${payment.reference}`,
    `Amount      ${zar.format(payment.amount / 100)}`,
    `Status      ${payment.status}`,
    `Settlement  ${payment.settlement_status}`,
  ].join('\n')
}

function PaymentDemo() {
  const [tab, setTab] = useState<(typeof paymentTabs)[number]>('REST API')
  const [records, setRecords] = useState([initialPayment])
  const [reference, setReference] = useState(initialPayment.reference)
  const [amount, setAmount] = useState(String(initialPayment.amount))
  const [lookup, setLookup] = useState(initialPayment.id)
  const [restError, setRestError] = useState('')
  const [mcp, setMcp] = useState<{
    status: string
    summary: string
    payload: unknown
  } | null>(null)

  const current = records[0]
  const cents = Number(amount.trim())
  const validAmount =
    /^\d+$/.test(amount.trim()) && Number.isSafeInteger(cents) && cents > 0

  function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const cleanReference = reference.trim()
    if (!cleanReference || !validAmount) {
      setRestError(!cleanReference
        ? 'Enter a payment reference.'
        : 'Enter a positive whole number of cents.')
      return
    }

    const id = `pr_demo_${1048 + records.length}`
    setRecords([
      { ...initialPayment, id, reference: cleanReference, amount: cents },
      ...records,
    ])
    setRestError('')
    setLookup(id)
    setMcp(null)
  }

  function advance(type: 'payment_request.paid' | 'settlement.paid') {
    const next: Payment = {
      ...current,
      status: 'paid',
      settlement_status: type === 'settlement.paid' ? 'settled' : 'pending',
      events: [...current.events, { type, created_at: new Date().toISOString() }],
    }

    setRecords([next, ...records.slice(1)])
    setMcp(null)
  }

  function readRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const record = records.find(({ id }) => id === lookup.trim())
    const text = record ? paymentSummary(record) : 'Payment request not found.'

    setMcp({
      status: record ? 'Read complete' : 'Tool error',
      summary: text,
      payload: {
        content: [{
          type: 'text',
          text: record ? JSON.stringify(paymentPayload(record)) : text,
        }],
        ...(record ? {} : { isError: true }),
      },
    })
  }

  const payload = paymentPayload(current)
  const command = 'grid min-h-[184px] content-between gap-3 p-5'

  return (
    <>
      <DemoTitle title="Payment sandbox" note="Browser demo" />
      <Tabs<(typeof paymentTabs)[number]>
        prefix="payment"
        label="Integration interfaces"
        items={paymentTabs}
        selected={tab}
        select={setTab}
      />

      <div role="tabpanel" id="payment-panel-0" aria-labelledby="payment-tab-0" hidden={tab !== 'REST API'}>
        <form className={command} onSubmit={createRequest}>
          <code className="text-xs text-[#a3edbd]">POST /v1/payment-requests</code>
          <div className="grid grid-cols-2 gap-2.5">
            <label className="grid gap-1.5 text-xs">
              Reference
              <input
                className={field}
                maxLength={80}
                value={reference}
                onChange={(event) => setReference(event.target.value)}
              />
            </label>
            <label className="grid gap-1.5 text-xs">
              Amount (ZAR cents)
              <input
                className={field}
                inputMode="numeric"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className={action} type="submit">Create request</button>
            <span className="text-xs text-[#b0c6b8]">
              {validAmount ? zar.format(cents / 100) : 'Enter an amount in cents.'}
            </span>
          </div>
        </form>
        <Result
          key={current.id + restError}
          title="Response"
          status={restError ? '400 Bad Request' : '201 Created'}
          summary={restError || paymentSummary(current)}
          payload={restError ? { error: restError } : payload}
        />
      </div>

      <div role="tabpanel" id="payment-panel-1" aria-labelledby="payment-tab-1" hidden={tab !== 'Events'}>
        <div className={command}>
          <code className="text-xs text-[#a3edbd]">GET /v1/events</code>
          <p className="text-xs">payment_request_id <code>{current.id}</code></p>
          <div className="flex flex-wrap gap-2">
            <button
              className={action}
              type="button"
              disabled={current.status === 'paid'}
              onClick={() => advance('payment_request.paid')}
            >
              Mark paid
            </button>
            <button
              className={action}
              type="button"
              disabled={current.status !== 'paid' || current.settlement_status === 'settled'}
              onClick={() => advance('settlement.paid')}
            >
              Settle payment
            </button>
          </div>
        </div>
        <Result
          key={current.id}
          title="Event history"
          status="200 OK"
          summary={
            current.events
              .map(({ type, created_at }) => `${type}  ${created_at.slice(11, 19)} UTC`)
              .join('\n') || 'No events yet. Mark the request paid to record its first event.'
          }
          payload={{ data: current.events }}
        />
      </div>

      <div role="tabpanel" id="payment-panel-2" aria-labelledby="payment-tab-2" hidden={tab !== 'MCP tool'}>
        <form className={command} onSubmit={readRequest}>
          <code className="text-xs text-[#a3edbd]">MCP get_payment_request</code>
          <label className="grid gap-1.5 text-xs">
            Payment request ID
            <input
              className={field}
              maxLength={80}
              value={lookup}
              onChange={(event) => setLookup(event.target.value)}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button className={action} type="submit">Read record</button>
            <span className="text-xs text-[#b0c6b8]">Read-only tool</span>
          </div>
        </form>
        <Result
          title="Tool result"
          status={mcp?.status ?? 'Ready'}
          summary={mcp?.summary ?? 'Read this request to inspect its latest payment and settlement status.'}
          payload={mcp?.payload ?? {}}
        />
      </div>
    </>
  )
}

function CreditDemo() {
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const lenderReview = submitted ? 'Pending lender review' : 'Not submitted'

  return (
    <>
      <DemoTitle title="Embedded credit" note="Example" />
      <div className="flex flex-wrap justify-between gap-2 border-y border-[#354b3f] px-5 py-3 text-xs">
        <span>South Africa · Working capital</span>
        <code>CR-0218</code>
      </div>
      <form
        className="grid min-h-[184px] content-between gap-3 p-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (!consent) return
          if (submitted) setConsent(false)
          setSubmitted(!submitted)
        }}
      >
        <p className="flex flex-wrap items-baseline gap-2">
          <strong className="text-2xl">R50,000</strong>
          <span className="text-xs text-[#b0c6b8]">requested by Business 001</span>
        </p>
        <label className="flex items-center gap-2.5 text-sm">
          <input
            type="checkbox"
            className="size-[19px] shrink-0 accent-[#59eb9f]"
            checked={consent}
            disabled={submitted}
            onChange={(event) => setConsent(event.target.checked)}
          />
          Share these sample business details with the lender to review this application.
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button className={action} type="submit" disabled={!consent}>
            {submitted ? 'Reset example' : 'Submit for review'}
          </button>
          <span className="text-xs text-[#b0c6b8]">
            {submitted ? 'Example submitted' : consent ? 'Consent recorded' : 'Consent required'}
          </span>
        </div>
      </form>
      <Result
        title="Assessment record"
        status={submitted ? 'Awaiting review' : consent ? 'Ready' : 'Draft'}
        summary={`Assessment ID   ca_demo_0218\nConsent         ${consent ? 'Recorded' : 'Required'}\nLatest event    ${submitted ? 'assessment.created' : '—'}\nLender decision ${lenderReview}`}
        payload={{
          id: 'ca_demo_0218',
          reference: 'CR-0218',
          merchant_id: 'biz_demo_001',
          requested_amount_minor: 5000000,
          currency: 'ZAR',
          credit_review_consent: consent,
          latest_event: submitted ? 'assessment.created' : null,
          lender_review: submitted ? 'pending' : 'not_submitted',
        }}
      />
    </>
  )
}

function DemoTitle({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex min-h-[53px] items-center justify-between gap-2 px-5">
      <h2 className="text-lg font-semibold tracking-tight text-[#f6fff8]">{title}</h2>
      <span className="text-[11px] text-[#c3d5c8]">{note}</span>
    </div>
  )
}

const overviewRows = [
  ['Legal structure', 'Registered company'],
  ['Approval', 'Business representative'],
  ['Bank details', 'Proof of business account'],
]

export default function ProductExplorer() {
  const [product, setProduct] = useState<(typeof productTabs)[number]>('Overview')

  return (
    <div id="product-explorer" className="min-w-0">
      <div className="overflow-hidden rounded-[10px] border border-[#b8cbbd] bg-weft-dark text-[#e7f4eb]">
        <Tabs<(typeof productTabs)[number]>
          prefix="product"
          label="Financial product explorer"
          items={productTabs}
          selected={product}
          select={setProduct}
        />

        <div role="tabpanel" id="product-panel-0" aria-labelledby="product-tab-0" hidden={product !== 'Overview'}>
          <DemoTitle title="Business onboarding" note="Example" />
          <div className="flex min-h-[42px] items-center justify-between gap-2 border-y border-[#354b3f] px-5 text-sm">
            <strong>Business 001</strong>
            <code className="text-xs text-[#a8c5b3]">biz_demo_001</code>
          </div>
          <dl className="grid min-h-[184px] content-center px-5 py-2.5">
            {overviewRows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(80px,0.77fr)_minmax(0,1.23fr)] items-center gap-2 border-b border-[#31483a] py-2.5 last:border-0">
                <dt className="font-mono text-xs text-[#b2cbbb]">{label}</dt>
                <dd className="text-sm">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid min-h-[176px] grid-rows-2 divide-y divide-[#cbdacf] bg-weft-mint px-5 text-[#152f20]">
            {(['Payments', 'Credit'] as const).map((item, index) => (
              <button
                key={item}
                type="button"
                className="flex items-center justify-between gap-2 text-left hover:underline"
                onClick={() => {
                  setProduct(item)
                  document.getElementById(`product-tab-${index + 1}`)?.focus()
                }}
              >
                <span>
                  <strong className="block text-[17px] font-semibold">{item}</strong>
                  <small className="text-[13px] text-[#4b6352]">
                    {item === 'Payments'
                      ? 'Sandbox · See when money arrives'
                      : 'Example · Apply for working capital'}
                  </small>
                </span>
                <span aria-hidden="true" className="text-xl text-[#146238]">→</span>
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id="product-panel-1" aria-labelledby="product-tab-1" hidden={product !== 'Payments'}>
          <PaymentDemo />
        </div>
        <div role="tabpanel" id="product-panel-2" aria-labelledby="product-tab-2" hidden={product !== 'Credit'}>
          <CreditDemo />
        </div>
      </div>
      <p className="pt-2.5 text-xs text-[#4e6456]">
        {product === 'Overview'
          ? 'Businesses choose what to share.'
          : product === 'Payments'
            ? 'Sample records reset when you refresh.'
            : 'Sample data. The lender makes the decision.'}
      </p>
    </div>
  )
}