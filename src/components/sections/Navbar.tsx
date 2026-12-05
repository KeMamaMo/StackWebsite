import { useEffect, useRef, useState } from 'react'

type NavbarProps = {
  onContact: () => void
}

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'Documentation', href: '/weft-docs.html' },
  { label: 'Coverage', href: '#coverage' },
]

const linkStyle =
  'text-sm font-[530] hover:text-[#12261b]! hover:underline hover:underline-offset-[5px]'

export default function Navbar({ onContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }

    const mobile = window.matchMedia('(max-width: 820px)')
    const closeMenu = () => setMenuOpen(false)

    mobile.addEventListener('change', closeMenu)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      mobile.removeEventListener('change', closeMenu)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header
      ref={header}
      className="relative z-10 border-b border-[#dae4dc] bg-white text-[#12261b] [--nav-gutter:clamp(20px,5.3vw,88px)]"
    >
      <div className="mx-auto flex min-h-[75px] max-w-[1420px] items-center justify-between gap-3 px-[var(--nav-gutter)] min-[991px]:gap-6 max-[820px]:min-h-16">
        <a
          href="#product"
          aria-label="Weft home"
          className="inline-flex items-center gap-[0.15em] text-[34px] font-[650] leading-none tracking-[-2.2px] hover:text-[#12261b]! max-[450px]:text-[29px]"
        >
          <span
            aria-hidden="true"
            className="inline-block -rotate-[25deg] pr-[0.04em] text-[1.24em] font-normal leading-[0.8] tracking-[-0.08em] text-[#08884d]"
          >
            ≋
          </span>
          weft
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-[13px] min-[821px]:flex min-[991px]:gap-[clamp(16px,2.5vw,34px)]"
        >
          {links.map(({ label, href }) => (
            <a key={href} href={href} className={`${linkStyle} max-[990px]:text-[13px]`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[9px] min-[821px]:gap-[13px] min-[991px]:gap-5">
          <a
            href="/weft-workspace.html"
            className={`${linkStyle} hidden whitespace-nowrap min-[821px]:inline max-[990px]:text-[13px]`}
          >
            Workspace <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-[39px] items-center justify-center gap-[18px] whitespace-nowrap rounded-[5px] border border-[#32e58c] bg-[#32e58c] px-[17px] py-3 text-[13px]! leading-[1.2]! font-[615]! text-[#10321e] hover:border-[#23cf7b] hover:bg-[#23cf7b] hover:text-[#10321e]! max-[450px]:min-h-[38px] max-[450px]:gap-2 max-[450px]:px-[11px] max-[450px]:py-2.5 max-[450px]:text-xs!"
            onClick={() => {
              setMenuOpen(false)
              onContact()
            }}
          >
            Plan your launch <span aria-hidden="true">↓</span>
          </button>

          <button
            ref={menuButton}
            type="button"
            aria-controls="weft-mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-10 shrink-0 place-items-center rounded border border-[#dae4dc] bg-white text-[#12261b] hover:bg-[#eef5ef] hover:text-[#12261b]! min-[821px]:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="w-[19px]"
            >
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="weft-mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full grid border-y border-[#dae4dc] bg-white px-[var(--nav-gutter)] pt-1 pb-3 shadow-[0_10px_20px_#15332512] min-[821px]:hidden"
      >
        {links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className={`${linkStyle} flex min-h-[43px] items-center`}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}

        <a
          href="/weft-workspace.html"
          className={`${linkStyle} flex min-h-[43px] items-center gap-1.5`}
          onClick={() => setMenuOpen(false)}
        >
          Open workspace <span aria-hidden="true">→</span>
        </a>
      </nav>
    </header>
  )
}