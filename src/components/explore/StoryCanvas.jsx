import { lazy, Suspense } from 'react'
import { STORY_PROJECTS } from '../../data/storyData'
import useIsDesktop from '../../hooks/useIsDesktop'

const Constellation = lazy(() => import('../constellation/Constellation'))

const DOMAIN_OVERLAYS = [
  { label: 'AI / ML', style: { top: '28%', left: '58%' } },
  { label: 'BACKEND', style: { top: '30%', right: '11%' } },
  { label: 'FULL STACK', style: { bottom: '20%', left: '72%' } },
]

export default function StoryCanvas({
  scrollProgress,
  activeChapterIndex,
  activeProjectIndex,
  theme,
}) {
  const isDesktop = useIsDesktop()
  if (!isDesktop) return null

  const chapterNumber = activeChapterIndex + 1
  const activeProject = STORY_PROJECTS[activeProjectIndex]

  // Smoothly expand from right-half anchor (offsetX=1.6) to full-screen background (offsetX=0)
  // between 78% and 96% scroll progress
  const rawExpand = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.18))
  const expandT = rawExpand * rawExpand * (3 - 2 * rawExpand)
  const offsetX = 1.6 * (1 - expandT)
  const maskStart = Math.round(38 * (1 - expandT))
  const maskOpaque = Math.round(52 * (1 - expandT))

  return (
    <div
      className="fixed top-16 inset-x-0 bottom-0 z-10 pointer-events-none"
      style={
        expandT < 0.98
          ? {
              maskImage: `linear-gradient(to right, transparent 0%, transparent ${maskStart}%, black ${maskOpaque}%, black 100%)`,
              WebkitMaskImage: `linear-gradient(to right, transparent 0%, transparent ${maskStart}%, black ${maskOpaque}%, black 100%)`,
            }
          : undefined
      }
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Constellation
          progress={scrollProgress}
          chapter={chapterNumber}
          theme={theme}
          activeProjectIndex={activeProjectIndex}
          offsetX={offsetX}
          autoRotate
        />
      </Suspense>

      {/* Chapter 4: HTML overlay labels for the 3 domain clusters */}
      {chapterNumber === 4 && (
        <div className="absolute inset-0 pointer-events-none">
          {DOMAIN_OVERLAYS.map((item) => (
            <span
              key={item.label}
              style={item.style}
              className="absolute -translate-x-1/2 label-mono px-2.5 py-1 rounded-[4px] border border-[var(--surface-hairline)] bg-[var(--surface-bg)] text-[var(--surface-text)]"
            >
              {item.label}
            </span>
          ))}
        </div>
      )}

      {/* Chapter 5: Active project indicator */}
      {chapterNumber === 5 && activeProject && (
        <div className="absolute bottom-8 right-8 px-3 py-1.5 rounded-[4px] border border-[var(--accent)] bg-[var(--surface-bg)]">
          <span className="label-mono text-[var(--surface-accent-text)]">
            {activeProject.number} · {activeProject.name}
          </span>
        </div>
      )}
    </div>
  )
}
