import { useEffect, useState } from 'react'
import './wallet-preview.css'

export default function WalletPreview() {
  const [step, setStep] = useState(1)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined

    function syncAnimation() {
      window.clearInterval(timer)
      setStep(motion.matches ? 1 : 0)
      if (!motion.matches) {
        timer = window.setInterval(() => setStep((current) => (current + 1) % 3), 2200)
      }
    }

    syncAnimation()
    motion.addEventListener('change', syncAnimation)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener('change', syncAnimation)
    }
  }, [])

  return (
    <div className="wallet-preview" role="img" aria-label="Example Kenya wallet showing a till payment, an airport driver payment and a top-up">
      <svg viewBox="0 0 460 680" width="100%" height="100%" aria-hidden="true" className="wallet-orbit">
        <circle cx="230" cy="340" r="250" fill="none" stroke="#DCDCE3" strokeWidth="1" />
        <circle cx="230" cy="340" r="190" fill="none" stroke="#E3E3E8" strokeWidth="1" />
        <path className="wf-dash" d="M30 560 C 120 380, 330 410, 440 140" fill="none" stroke="#1F2B4D" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </svg>

      <div className="wallet-notice wallet-notice--driver wf-float2">
        <span className="wallet-notice-icon">
          <svg width="18" height="18" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M7 10 L10.5 18 L14 11 L17.5 18 L21 10" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="wallet-notice-copy">
          <span className="wallet-notice-time">WEFT · now</span>
          <span className="wallet-notice-text">Airport driver paid KSh 1,200</span>
        </span>
      </div>

      <div className="wallet-notice wallet-notice--refund wf-float3">
        <span className="wallet-notice-icon wallet-notice-icon--refund">
          <svg width="18" height="18" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M7 10 L10.5 18 L14 11 L17.5 18 L21 10" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="wallet-notice-copy">
          <span className="wallet-notice-time">WEFT · 4 Jan</span>
          <span className="wallet-notice-text">R404 is back in your account</span>
        </span>
      </div>

      <div className="wallet-device wf-float">
        <span className="wallet-device-button wallet-device-button--mute" />
        <span className="wallet-device-button wallet-device-button--up" />
        <span className="wallet-device-button wallet-device-button--down" />
        <span className="wallet-device-button wallet-device-button--power" />
        <div className="wallet-frame">
          <div className="wallet-screen">

            <div className="wallet-camera" />

            <div className="wallet-statusbar">
              <span className="wallet-clock">9:41</span>
              <span className="wallet-signal">
                <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
                  <rect x="0" y="7" width="3" height="4" rx="1" fill="#0B0B0F" />
                  <rect x="4.5" y="5" width="3" height="6" rx="1" fill="#0B0B0F" />
                  <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#0B0B0F" />
                  <rect x="13.5" y="0" width="3" height="11" rx="1" fill="#0B0B0F" />
                </svg>
                <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true">
                  <path d="M1 4 A9 9 0 0 1 14 4" stroke="#0B0B0F" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M3.4 6.4 A5.6 5.6 0 0 1 11.6 6.4" stroke="#0B0B0F" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="7.5" cy="9.3" r="1.4" fill="#0B0B0F" />
                </svg>
                <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
                  <rect x="0.6" y="0.6" width="22" height="10.8" rx="3.4" stroke="#0B0B0F" strokeOpacity="0.4" strokeWidth="1.2" />
                  <rect x="2.4" y="2.4" width="16" height="7.2" rx="2" fill="#0B0B0F" />
                  <path d="M24.2 4 V8" stroke="#0B0B0F" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
            </div>

            <div className="wallet-content">
              <div className="wallet-heading">
                <span className="wallet-heading-copy">
                  <span className="wallet-location">Nairobi · Day 1</span>
                  <span className="wallet-title">Kenya wallet</span>
                </span>
                <span className="wallet-example">Example</span>
              </div>

              <div className="wallet-balance">
                <svg width="140" height="140" viewBox="0 0 140 140" fill="none" aria-hidden="true" className="wallet-balance-rings">
                  <circle cx="70" cy="70" r="60" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="70" cy="70" r="38" stroke="#FFFFFF" strokeWidth="1.5" />
                </svg>
                <span className="wallet-balance-label">Available</span>
                <span className="wallet-balance-value">{step === 2 ? 'KSh 5,890.00' : 'KSh 6,240.00'}</span>
                <span className="wallet-bank">Held in KES by your partner bank</span>
              </div>

              <div className="wallet-payment">
                <div className="wallet-progress">
                  {[0, 1, 2].map((index) => (
                    <span key={index} className="wallet-progress-segment" data-complete={step >= index} />
                  ))}
                </div>
                <div className="wallet-payment-row">
                  <span className="wallet-payment-label">Till number</span>
                  <span className="wallet-till">543 210</span>
                </div>
                {step === 0 ? (
                  <div className="wallet-lookup wf-rise">
                    <span className="wallet-search-dot wf-blink" />
                    <span className="wallet-search-label">Checking who you’re paying…</span>
                  </div>
                ) : (
                  <div className="wallet-lookup wallet-lookup--verified wf-rise">
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <circle cx="9" cy="9" r="8" stroke="#1F2B4D" strokeWidth="1.6" />
                      <path d="M5.5 9.2 L7.9 11.5 L12.5 6.6" stroke="#1F2B4D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="wallet-recipient">Wanjiru’s Kiosk</span>
                  </div>
                )}
                <div className="wallet-payment-row">
                  <span className="wallet-payment-label">Amount</span>
                  <span className="wallet-amount">KSh 350</span>
                </div>
                {step === 2 ? (
                  <div className="wallet-pay wallet-pay--paid wf-rise">
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path d="M4 9.5 L7.5 13 L14 5.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Paid · receipt sent
                  </div>
                ) : (
                  <span className="wallet-pay">Pay</span>
                )}
              </div>

              <div className="wallet-transactions">
                <div className="wallet-transaction wallet-transaction--first">
                  <span className="wallet-transaction-copy">
                    <span className="wallet-transaction-name">Joseph · driver</span>
                    <span className="wallet-transaction-detail">Phone number · 9:12</span>
                  </span>
                  <span className="wallet-transaction-name">–KSh 1,200</span>
                </div>
                <div className="wallet-transaction">
                  <span className="wallet-transaction-copy">
                    <span className="wallet-transaction-name">Funded from home</span>
                    <span className="wallet-transaction-detail">R1,010 · R1 = KSh 7.00</span>
                  </span>
                  <span className="wallet-transaction-name wallet-transaction-name--credit">+KSh 7,000</span>
                </div>
              </div>
            </div>

            <div className="wallet-tabs">
              <span className="wallet-tab wallet-tab--active">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="16" height="12" rx="3" />
                  <path d="M3 9H19" />
                </svg>
                Wallet
              </span>
              <span className="wallet-tab">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 4H9V9H4Z M13 4H18V9H13Z M4 13H9V18H4Z M13 13H15 M17 13H18V15 M13 17H18" />
                </svg>
                Pay
              </span>
              <span className="wallet-tab">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 7H17 M5 11H17 M5 15H12" />
                </svg>
                Activity
              </span>
              <span className="wallet-tab">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 3C7 3 5 6 5 9C5 13 11 19 11 19C11 19 17 13 17 9C17 6 15 3 11 3Z" />
                  <circle cx="11" cy="9" r="2.2" />
                </svg>
                Trip
              </span>
            </div>
            <div className="wallet-home-indicator" />
          </div>
        </div>
      </div>
    </div>
  )
}
