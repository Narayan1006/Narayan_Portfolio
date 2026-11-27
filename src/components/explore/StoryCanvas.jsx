import { lazy, Suspense } from 'react'
import { STORY_PROJECTS } from '../../data/storyData'
import useIsDesktop from '../../hooks/useIsDesktop'

const Constellation = lazy(() => import('../constellation/Constellation'))

const DOMAIN_OVERLAYS = [
  { label: 'AI / ML', style: { top: '27%', left: '22%' } },
  { label: 'BACKEND', style: { top: '29%', right: '18%' } },
  { label: 'FULL STACK', style: { bottom: '20%', left: '46%' } },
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

  return (
    <div
      className="fixed top-16 right-0 bottom-0 w-[52%] z-10 pointer-events-none"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
      }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Constellation
          progress={scrollProgress}
          chapter={chapterNumber}
          theme={theme}
          activeProjectIndex={activeProjectIndex}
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
