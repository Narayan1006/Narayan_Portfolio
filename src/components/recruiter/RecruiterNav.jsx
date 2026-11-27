import { useState, useEffect } from 'react'
import { PROFILE } from '../../data/recruiterData'
import { Button, Nav } from '../ui'

const NAV_LINKS = [
  { name: 'Profile', href: '#profile' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Problem Solving', href: '#dsa' },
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
      <div className="w-full max-w-[1380px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0 whitespace-nowrap"
          >
            ← Gateway
          </button>
          <span className="hidden xl:inline text-[var(--surface-hairline)]">|</span>
          <a
            href="#profile"
            className="hidden xl:inline label-mono text-[var(--surface-text)] hover:text-[var(--surface-accent-text)] transition-colors whitespace-nowrap"
          >
            {PROFILE.name}
          </a>
        </div>

        <nav aria-label="Recruiter sections" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={id}
                href={link.href}
                className={`label-mono text-[11px] min-h-[44px] inline-flex items-center whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[var(--surface-accent-text)]'
                    : 'text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="hidden sm:inline-flex label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] bg-transparent items-center cursor-pointer"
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
        className="lg:hidden border-t border-[var(--surface-hairline)] px-6 flex items-center gap-5 overflow-x-auto"
      >
        {NAV_LINKS.map((link) => {
          const id = link.href.slice(1)
          const isActive = activeSection === id
          return (
            <a
              key={id}
              href={link.href}
              className={`label-mono text-[11px] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-[var(--surface-accent-text)]'
                  : 'text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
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
