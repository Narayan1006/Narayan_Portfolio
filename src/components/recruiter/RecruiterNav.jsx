import { useState, useEffect } from 'react'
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
  const [activeSection, setActiveSection] = useState('profile')

  useEffect(() => {
    const handleScroll = () => {
      const triggerY = window.scrollY + 140
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.slice(1)
        const el = document.getElementById(id)
        if (el && el.offsetTop <= triggerY) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Nav>
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0 whitespace-nowrap"
          >
            ← Gateway
          </button>
          <span className="hidden sm:inline text-[var(--surface-hairline)]">|</span>
          <a
            href="#profile"
            className="hidden sm:inline-flex items-center gap-2.5 label-mono text-[var(--surface-text)] hover:text-[var(--surface-accent-text)] transition-colors whitespace-nowrap"
          >
            <img
              src="/monogram.webp"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-[4px] border border-[var(--surface-hairline)] object-contain bg-[#EBE7DF]"
            />
            <span className="hidden xl:inline">{PROFILE.name}</span>
          </a>
        </div>

        <nav aria-label="Recruiter sections" className="hidden lg:flex flex-1 justify-center items-center gap-2 xl:gap-4 min-w-0">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`label-mono text-[11px] min-h-[44px] px-2 inline-flex items-center whitespace-nowrap border-b-2 transition-colors ${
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

        <div className="flex items-center gap-2.5 shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="hidden sm:inline-flex label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] hover:border-[var(--accent)] bg-transparent items-center cursor-pointer whitespace-nowrap"
            >
              Story →
            </button>
          )}
          <Button
            variant="primary"
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↓
          </Button>
        </div>
      </div>

      {/* Mobile / Tablet horizontally scrollable section anchors */}
      <nav
        aria-label="Recruiter sections mobile"
        className="lg:hidden border-t border-[var(--surface-hairline)] px-6 flex items-center gap-5 overflow-x-auto no-scrollbar"
      >
        {NAV_LINKS.map((link) => {
          const id = link.href.slice(1)
          const isActive = activeSection === id
          return (
            <a
              key={id}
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
