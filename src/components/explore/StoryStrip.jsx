import { CHAPTERS } from '../../data/storyData'
import { Nav } from '../ui'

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
    <Nav className="fixed top-0 left-0 right-0 z-50">
      {/* Top hairline progress indicator */}
      <div className="w-full max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4 relative">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onNavigateBack}
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0"
          >
            ← Gateway
          </button>
          <span className="md:hidden label-mono text-[var(--surface-text)] truncate">
            {currentChapter.number} · {currentChapter.label}
          </span>
        </div>

        <nav aria-label="Story chapters" className="hidden md:flex items-center gap-3 lg:gap-4">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIndex
            const isPassed = idx < activeChapterIndex
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJump(ch.id)}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-1 bg-transparent border-0 cursor-pointer group"
                aria-current={isActive ? 'step' : undefined}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-[4px] transition-colors ${
                    isActive
                      ? 'bg-[#E8A33D]'
                      : isPassed
                      ? 'bg-[var(--surface-text)]'
                      : 'bg-[var(--surface-hairline)] group-hover:bg-[var(--surface-muted)]'
                  }`}
                />
                <span
                  className={`label-mono text-[11px] transition-colors ${
                    isActive
                      ? 'text-[var(--surface-text)]'
                      : 'text-[var(--surface-muted)] group-hover:text-[var(--surface-text)]'
                  }`}
                >
                  {ch.label}
                </span>
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate?.('recruiter')}
            className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 transition-opacity min-h-[44px] px-3 rounded-[4px] border border-[var(--surface-hairline)] bg-transparent inline-flex items-center cursor-pointer"
          >
            Recruiter →
          </button>
          <span className="hidden sm:inline label-mono text-[var(--surface-muted)]">
            {currentChapter.number}/{String(CHAPTERS.length).padStart(2, '0')}
          </span>
        </div>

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
    </Nav>
  )
}
