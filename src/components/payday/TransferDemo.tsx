import { useEffect, useReducer, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'

const stages = [
  {
    label: 'Check amount',
    progress: '0%',
    status: 'Review transfer',
    description: 'See what you’ll pay and what your family gets.',
  },
  {
    label: 'Check wallet',
    progress: '50%',
    status: 'Wallet name checked',
    description: 'Check the name on the wallet before you send.',
  },
  {
    label: 'See it land',
    progress: '100%',
    status: 'Landed at 10:24',
    description: 'Get a confirmation when the money reaches their wallet.',
  },
]

type Playback = 'ready' | 'playing' | 'paused' | 'complete'
type DemoState = { step: number; playback: Playback }
type DemoAction =
  | { type: 'select'; step: number }
  | { type: 'autoplay' | 'toggle' | 'pause' | 'advance' }

const playbackLabels: Record<Playback, string> = {
  ready: 'Play demo',
  playing: 'Pause',
  paused: 'Resume',
  complete: 'Replay',
}

function updateDemo(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'select':
      return { step: action.step, playback: 'complete' }
    case 'autoplay':
      return state.playback === 'ready' ? { step: 0, playback: 'playing' } : state
    case 'toggle':
      if (state.playback === 'playing') return { ...state, playback: 'paused' }
      return { step: state.playback === 'paused' ? state.step : 0, playback: 'playing' }
    case 'pause':
      return state.playback === 'playing' ? { ...state, playback: 'paused' } : state
    case 'advance': {
      if (state.playback !== 'playing') return state
      const step = state.step + 1
      return { step, playback: step === stages.length - 1 ? 'complete' : 'playing' }
    }
  }
}

export default function TransferDemo({ logo }: { logo: ReactNode }) {
  const [state, dispatch] = useReducer(updateDemo, { step: 0, playback: 'ready' })
  const demo = useRef<HTMLElement>(null)
  const { step, playback } = state
  const stage = stages[step]
  const delivered = step === stages.length - 1

  useEffect(() => {
    if (playback !== 'playing') return
    const timer = window.setTimeout(() => dispatch({ type: 'advance' }), 1900)
    return () => window.clearTimeout(timer)
  }, [playback, step])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function pauseForReducedMotion(event: MediaQueryListEvent) {
      if (event.matches) dispatch({ type: 'pause' })
    }
    motion.addEventListener('change', pauseForReducedMotion)

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.42) {
          dispatch({ type: 'pause' })
        } else if (!motion.matches) {
          dispatch({ type: 'autoplay' })
        }
      }, { threshold: 0.42 })

    if (demo.current) observer?.observe(demo.current)
    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', pauseForReducedMotion)
    }
  }, [])

  return (
    <section
      className="demo"
      id="demo"
      aria-labelledby="demo-title"
      tabIndex={-1}
      ref={demo}
      style={{ '--transfer-progress': stage.progress } as CSSProperties}
    >
      <header className="demo-header">
        <h2 id="demo-title">See a transfer in action</h2>
        <span className="demo-label">Example transfer</span>
      </header>
      <div className="route">
        <span className="route-city">South Africa</span>
        <span className="route-line" aria-hidden="true"><span className="route-pulse" /></span>
        <span className="route-city">Zimbabwe</span>
      </div>
      <div className="phone-area">
        <div className="phone">
          <div className="phone-top" aria-hidden="true"><span>9:41</span><span>100%</span></div>
          {logo}
          <div className="wallet-card">
            <p>Mama gets</p>
            <strong>US$65.68</strong>
            <div className="wallet-details">
              <p>You pay</p><p><b>R1,200</b> incl. fee</p>
            </div>
          </div>
          <div className="recipient">
            <span className="recipient-icon" aria-hidden="true">GN</span>
            <div>
              <strong>Grace Ncube</strong>
              <span>{step === 0 ? 'EcoCash wallet' : 'EcoCash wallet confirmed'}</span>
            </div>
          </div>
          <div key={step} className={`phone-status stage-change${delivered ? ' is-delivered' : ''}`}>
            <span className="status-icon" aria-hidden="true">{step === 0 ? '1' : '✓'}</span>
            <span>{stage.status}</span>
          </div>
        </div>
        {delivered && (
          <div className="receipt">
            <span aria-hidden="true">✓</span>
            <div><strong>Money received</strong><small>US$65.68 in Grace’s EcoCash wallet</small></div>
          </div>
        )}
      </div>
      <div className="demo-controls">
        <div className="demo-steps" role="group" aria-label="Transfer steps">
          {stages.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={step === index} onClick={() => dispatch({ type: 'select', step: index })}>
              {label}
            </button>
          ))}
        </div>
        <div className="demo-explainer">
          <p aria-live="polite">{stage.description}</p>
          <button type="button" className="replay" onClick={() => dispatch({ type: 'toggle' })}>
            {playbackLabels[playback]}
          </button>
        </div>
      </div>
    </section>
  )
}
