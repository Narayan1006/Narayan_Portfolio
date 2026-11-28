import { useRef, useEffect, useState } from 'react'
import { CHAPTERS } from '../../data/storyData'
import { PROFILE } from '../../data/recruiterData'
import { Button, Nav } from '../ui'

const SHORT_LABELS = {
  certificates: 'Certs',
}

export default function StoryStrip({
  activeChapterIndex,
  scrollProgress,
  onNavigateBack,
  onNavigate,
}) {
  const navRef = useRef(null)
  const tabRefs = useRef([])
  const [indicator, setIndicator] = useState({ x: 0, w: 0, ready: false })

  useEffect(() => {
    const updateIndicator = () => {
      const btn = tabRefs.current[activeChapterIndex]
      const nav = navRef.current
      if (!btn || !nav) return
      setIndicator({
        x: btn.offsetLeft,
        w: btn.offsetWidth,
        ready: true,
      })
    }

    updateIndicator()
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator)
    }
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeChapterIndex])

  const handleJump = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const ratio = Math.min(1, Math.max(0, scrollProgress))

  return (
    <Nav fixed className="z-50">
      <div className="w-full px-3 sm:px-5 h-16 flex items-center justify-between gap-4 relative">
        {/* Left: Extreme left corner */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="link-underline label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] focus-visible:text-[var(--surface-text)] transition-colors min-h-[44px] px-1 inline-flex items-center cursor-pointer bg-transparent border-0 whitespace-nowrap"
          >
            ← Gateway
          </button>
        </div>

        {/* Center: Clean 8-chapter jump bar with sliding underline */}
        <nav
          ref={navRef}
          aria-label="Story chapters"
          className="hidden md:flex flex-1 justify-center items-center gap-1 lg:gap-1.5 min-w-0 overflow-x-auto no-scrollbar relative"
        >
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIndex
            const isPassed = idx < activeChapterIndex
            const label = SHORT_LABELS[ch.id] || ch.label
            return (
              <button
                key={ch.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                onClick={() => handleJump(ch.id)}
                title={`${ch.number} — ${ch.label}`}
                aria-current={isActive ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-2 bg-transparent border-0 transition-opacity duration-300 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'opacity-100 text-[var(--surface-text)]'
                    : 'opacity-70 hover:opacity-100 text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-[2px] transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#E8A33D]'
                      : isPassed
                      ? 'bg-[var(--surface-text)]'
                      : 'bg-[var(--surface-hairline)]'
                  }`}
                />
                <span className="label-mono text-[11px]">{label}</span>
              </button>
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

        {/* Right: Recruiter + Resume */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate?.('recruiter')}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] hover:border-[var(--accent)] bg-transparent inline-flex items-center cursor-pointer whitespace-nowrap transition-colors active:scale-[0.98]"
          >
            Recruiter →
          </button>
          <Button
            variant="primary"
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
          >
            Resume ↓
          </Button>
        </div>

        {/* Hairline scroll progress bar (transform scaleX only) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-transparent pointer-events-none overflow-hidden"
        >
          <div
            className="w-full h-full bg-[#E8A33D] origin-left transition-transform duration-150"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>
      </div>

      {/* Mobile horizontally scrollable chapter strip */}
      <nav
        aria-label="Story chapters mobile"
        className="md:hidden border-t border-[var(--surface-hairline)] px-6 flex items-center gap-4 overflow-x-auto no-scrollbar"
      >
        {CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeChapterIndex
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleJump(ch.id)}
              aria-current={isActive ? 'step' : undefined}
              className={`label-mono text-[11px] min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 bg-transparent border-0 border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#E8A33D] text-[var(--surface-text)]'
                  : 'border-transparent text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
              }`}
            >
              {ch.number} · {SHORT_LABELS[ch.id] || ch.label}
            </button>
          )
        })}
      </nav>
    </Nav>
  )
}
