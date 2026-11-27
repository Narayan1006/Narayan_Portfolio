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
  const handleJump = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0]
  const pct = Math.min(100, Math.max(0, scrollProgress * 100))

  return (
    <Nav fixed className="z-50">
      <div className="w-full max-w-[1380px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4 relative">
        {/* Left: Back to Gateway + Monogram */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0 whitespace-nowrap"
          >
            ← Gateway
          </button>
          <span className="hidden sm:inline text-[var(--surface-hairline)]">|</span>
          <span className="hidden sm:inline-flex items-center gap-2.5 label-mono text-[var(--surface-text)] whitespace-nowrap">
            <span className="w-6 h-6 rounded-[4px] bg-[#14130F] text-[#EBE7DF] border border-[var(--surface-hairline)] font-['Space_Grotesk'] font-semibold text-[13px] inline-flex items-center justify-center">
              N
            </span>
            <span className="hidden xl:inline">{PROFILE.name}</span>
          </span>
        </div>

        {/* Center: Clean 8-chapter jump bar (Desktop) */}
        <nav
          aria-label="Story chapters"
          className="hidden md:flex items-center gap-1 lg:gap-2 xl:gap-3"
        >
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIndex
            const isPassed = idx < activeChapterIndex
            const label = SHORT_LABELS[ch.id] || ch.label
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                title={`${ch.number} — ${ch.label}`}
                aria-current={isActive ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-2 bg-transparent border-0 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#E8A33D] text-[var(--surface-text)]'
                    : 'border-transparent text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-[2px] transition-colors ${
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
        </nav>

        {/* Right: Chapter counter + Recruiter + Resume */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden lg:inline label-mono text-[var(--surface-muted)] mr-1">
            {currentChapter.number}/{String(CHAPTERS.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => onNavigate?.('recruiter')}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] hover:border-[var(--accent)] bg-transparent inline-flex items-center cursor-pointer whitespace-nowrap transition-colors"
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

        {/* Hairline scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-[#E8A33D] transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Mobile horizontally scrollable chapter strip */}
      <nav
        aria-label="Story chapters mobile"
        className="md:hidden border-t border-[var(--surface-hairline)] px-6 flex items-center gap-4 overflow-x-auto"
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
