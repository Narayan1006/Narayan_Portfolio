import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StoryCanvas from '../components/explore/StoryCanvas'
import StoryStrip from '../components/explore/StoryStrip'
import StoryChapters from '../components/explore/StoryChapters'
import ConstellationSvg from '../components/constellation/ConstellationSvg'
import { CHAPTERS } from '../data/storyData'
import useIsDesktop from '../hooks/useIsDesktop'

gsap.registerPlugin(ScrollTrigger)

export default function ExplorePage({ onNavigateBack, onNavigate }) {
  const isDesktop = useIsDesktop()
  const scrollContainerRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [bgColor, setBgColor] = useState('#EBE7DF')

  const isDarkTheme = scrollProgress >= 0.34
  const theme = isDarkTheme ? 'dark' : 'light'

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const bgState = { color: '#EBE7DF' }

      // 1. Master timeline: background interpolation (#EBE7DF -> #040404) & progress tracking
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          onUpdate: (self) => {
            const prog = self.progress
            setScrollProgress(prog)
            setBgColor(bgState.color)

            let currIdx = 0
            for (let i = CHAPTERS.length - 1; i >= 0; i--) {
              if (prog >= CHAPTERS[i].progress - 0.04) {
                currIdx = i
                break
              }
            }
            setActiveChapterIndex(currIdx)
          },
        },
      })

      tl.to(bgState, { color: '#C8C2B6', duration: 0.25 }, 0)
      tl.to(bgState, { color: '#1E1C18', duration: 0.2 }, 0.25)
      tl.to(bgState, { color: '#040404', duration: 0.55 }, 0.45)

      // 2. Per-project ScrollTriggers (6 triggers) so active project node syncs with card
      const projectCards = gsap.utils.toArray('.story-project-card')
      projectCards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveProjectIndex(idx),
          onEnterBack: () => setActiveProjectIndex(idx),
        })
      })
    }, scrollContainerRef)

    // Refresh ScrollTrigger after fonts finish loading and on window resize
    let resizeTimer
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150)
    }
    window.addEventListener('resize', handleResize)

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }

    return () => {
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      ctx.revert()
    }
  }, [])

  return (
    <div
      ref={scrollContainerRef}
      className={`relative min-h-screen transition-colors duration-150 ${
        isDarkTheme ? 'theme-dark text-[#F2EFE8]' : 'theme-light text-[#14130F]'
      }`}
      style={{ backgroundColor: bgColor }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#14130F] focus:text-[#EBE7DF] label-mono"
      >
        Skip to content
      </a>

      {/* Desktop WebGL Constellation (right 52%) */}
      <StoryCanvas
        scrollProgress={scrollProgress}
        activeChapterIndex={activeChapterIndex}
        activeProjectIndex={activeProjectIndex}
        theme={theme}
      />

      {/* Mobile SVG Constellation backdrop (< 768px, never WebGL) */}
      {!isDesktop && (
        <div
          className="fixed inset-0 z-0 pointer-events-none opacity-20"
          aria-hidden="true"
        >
          <ConstellationSvg
            progress={scrollProgress}
            chapter={activeChapterIndex + 1}
            theme={theme}
            activeProjectIndex={activeProjectIndex}
          />
        </div>
      )}

      {/* Slim hairline chapter strip */}
      <StoryStrip
        activeChapterIndex={activeChapterIndex}
        scrollProgress={scrollProgress}
        onNavigateBack={onNavigateBack}
        onNavigate={onNavigate}
      />

      {/* Left-column / responsive chapters */}
      <main id="main-content">
        <StoryChapters
          activeProjectIndex={activeProjectIndex}
          onNavigate={onNavigate}
          onNavigateBack={onNavigateBack}
        />
      </main>
    </div>
  )
}
