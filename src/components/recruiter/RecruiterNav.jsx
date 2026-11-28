import { useState, useEffect, useRef } from 'react'
import { PROFILE } from '../../data/recruiterData'
import { Button, Nav } from '../ui'

const NAV_LINKS = [
  { name: 'Profile', href: '#profile' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'DSA', href: '#dsa' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]

export default function RecruiterNav({ onNavigateBack, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const navRef = useRef(null)
  const linkRefs = useRef([])
  const [indicator, setIndicator] = useState({ x: 0, w: 0, ready: false })

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.scrollY + 140
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1)
        const el = document.getElementById(id)
        if (el && el.offsetTop <= triggerY) {
          setActiveIndex(i)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const updateIndicator = () => {
      const linkEl = linkRefs.current[activeIndex]
      const navEl = navRef.current
      if (!linkEl || !navEl) return
      setIndicator({
        x: linkEl.offsetLeft,
        w: linkEl.offsetWidth,
        ready: true,
      })
    }

    updateIndicator()
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator)
    }
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeIndex])

  return (
    <Nav>
      <div className="w-full px-3 sm:px-5 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="link-underline label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] focus-visible:text-[var(--surface-text)] transition-colors min-h-[44px] px-1 inline-flex items-center cursor-pointer bg-transparent border-0 whitespace-nowrap"
          >
            ← Gateway
          </button>
          <span className="hidden sm:inline text-[var(--surface-hairline)]">|</span>
          <a
            href="#profile"
            aria-label={PROFILE.name}
            className="hidden sm:inline-flex items-center gap-2.5 label-mono text-[var(--surface-text)] hover:text-[var(--surface-accent-text)] transition-colors whitespace-nowrap"
          >
            <img
              src="/monogram.webp"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="w-7 h-7 rounded-[4px] border border-[var(--surface-hairline)] object-contain bg-[#EBE7DF]"
            />
            <span className="hidden xl:inline">{PROFILE.name}</span>
          </a>
        </div>

        <nav
          ref={navRef}
          aria-label="Recruiter sections"
          className="hidden lg:flex flex-1 justify-center items-center gap-2 xl:gap-4 min-w-0 relative"
        >
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeIndex === idx
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[idx] = el
                }}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`label-mono text-[11px] min-h-[44px] px-2 inline-flex items-center whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[var(--surface-text)]'
                    : 'text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
                }`}
              >
                {link.name}
              </a>
            )
          })}

          {indicator.ready && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] bg-[#E8A33D] pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left"
              style={{
                width: `${indicator.w}px`,
                transform: `translateX(${indicator.x}px)`,
              }}
            />
          )}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="hidden sm:inline-flex label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] hover:border-[var(--accent)] bg-transparent items-center cursor-pointer whitespace-nowrap active:scale-[0.98] transition-colors"
            >
              Story →
            </button>
          )}
          <Button
            variant="primary"
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <span>Resume</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </Button>
        </div>
      </div>

      {/* Mobile / Tablet horizontally scrollable section anchors */}
      <nav
        aria-label="Recruiter sections mobile"
        className="lg:hidden border-t border-[var(--surface-hairline)] px-6 flex items-center gap-5 overflow-x-auto no-scrollbar"
      >
        {NAV_LINKS.map((link, idx) => {
          const isActive = activeIndex === idx
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? 'location' : undefined}
              className={`label-mono text-[11px] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[#E8A33D] text-[var(--surface-text)]'
                  : 'border-transparent text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
              }`}
            >
              {link.name}
            </a>
          )
        })}
      </nav>
    </Nav>
  )
}
