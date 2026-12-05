import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import LandingSections from './components/sections/LandingSections'
import Contact from './components/sections/Contact'

export default function App() {
  function openContact() {
    const heading = document.getElementById('launch-heading')

    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({
      block: 'center',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <div id="top" className="min-h-screen bg-white font-sans text-weft-ink">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3"
        href="#main"
      >
        Skip to content
      </a>

      <Navbar onContact={openContact} />

      <main id="main" tabIndex={-1}>
        <Hero onContact={openContact} />
        <LandingSections />
        <Contact />
      </main>

      <footer className="border-t border-weft-line">
        <div className="weft-frame flex min-h-24 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
          <a
            href="#top"
            aria-label="Weft home"
            className="inline-flex items-center gap-1 text-[28px] font-semibold tracking-[-2px]"
          >
            <span aria-hidden="true" className="inline-block -rotate-[25deg] text-[#08884d]">
              ≋
            </span>
            weft
          </a>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 text-[13px] [&_a]:py-2 [&_a:hover]:underline"
          >
            <a href="/weft-docs.html">API docs</a>
            <a href="/weft-about.html">About us</a>
            <a href="/weft-scenarios.html">Product previews</a>
            <a href="/weft-workspace.html">Workspace</a>
            <a href="#launch">Contact Weft</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}