import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { PROFILE } from '../data/recruiterData'
import { PROJECTS_DATA } from '../data/projectsData'
import { dsa } from '../data/dsa'
import ConstellationSvg from './constellation/ConstellationSvg'
import { MaskedLines } from './ui'
import useIsDesktop from '../hooks/useIsDesktop'
import useReveal from '../hooks/useReveal'
import useCountUp from '../hooks/useCountUp'
import useScramble from '../hooks/useScramble'
import useParallax from '../hooks/useParallax'

const Constellation = lazy(() => import('./constellation/Constellation'))

export default function GatewayScreen({ onNavigate }) {
  const isDesktop = useIsDesktop()
  const [canvasReady, setCanvasReady] = useState(false)

  const roleRef = useRef(null)
  const cardsRef = useRef(null)
  const heroWrapRef = useRef(null)
  const heroParallaxRef = useRef(null)
  const constellationParallaxRef = useRef(null)

  const { text: badgeText } = useScramble(PROFILE.availability, { duration: 500 })
  const { text: idxOneText } = useScramble('01', { duration: 500 })
  const { text: idxTwoText } = useScramble('02', { duration: 500, delay: 80 })

  const { value: solvedCount } = useCountUp(dsa.totals.solved, { duration: 1200 })
  const { value: projectsCount } = useCountUp(PROJECTS_DATA.length, { duration: 1200 })

  useReveal(roleRef, { y: 12, duration: 0.6, delay: 0.2, stagger: 0.08, selector: '.role-item' })
  useReveal(cardsRef, { y: 16, duration: 0.6, delay: 0.28, stagger: 0.1, selector: '.gateway-card' })
  useReveal(heroWrapRef, { y: 12, duration: 0.7, delay: 0.15 })

  useParallax(heroParallaxRef, { maxOffset: 8, invert: false })
  useParallax(constellationParallaxRef, { maxOffset: 4, invert: true })

  useEffect(() => {
    if (!isDesktop) return
    const timer = setTimeout(() => setCanvasReady(true), 60)
    return () => clearTimeout(timer)
  }, [isDesktop])

  // Keyboard shortcuts: 1 / E for Explore, 2 / R for Recruiter
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
      if (e.key === '1' || e.key === 'e' || e.key === 'E') {
        onNavigate?.('explore')
      } else if (e.key === '2' || e.key === 'r' || e.key === 'R') {
        onNavigate?.('recruiter')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onNavigate])

  return (
    <div className="theme-light relative min-h-dvh w-full bg-[#EBE7DF] text-[#14130F] overflow-x-clip flex flex-col justify-between pb-[env(safe-area-inset-bottom)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#14130F] focus:text-[#EBE7DF] label-mono"
      >
        Skip to content
      </a>

      {/* MOBILE SVG CONSTELLATION (< 768px, never WebGL) */}
      {!isDesktop && (
        <div
          className="md:hidden absolute inset-0 z-0 pointer-events-none opacity-25"
          aria-hidden="true"
        >
          <ConstellationSvg chapter={8} theme="light" />
        </div>
      )}

      {/* DESKTOP CONSTELLATION BEHIND HERO ILLUSTRATION (inverse half-strength parallax) */}
      {isDesktop && (
        <div
          ref={constellationParallaxRef}
          className={`hidden md:block absolute top-0 right-0 bottom-0 w-[56%] z-0 pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
          }}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Constellation chapter={7} theme="light" autoRotate />
          </Suspense>
        </div>
      )}

      {/* TOP BAR */}
      <header className="relative z-10 w-full border-b border-[var(--surface-hairline)]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/monogram.webp"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="w-7 h-7 rounded-[4px] border border-[var(--surface-hairline)] object-contain bg-[#EBE7DF]"
            />
            <span className="label-mono text-[#14130F]">
              {PROFILE.name}
            </span>
            <span className="hidden sm:inline label-mono text-[var(--surface-muted)]">
              · {PROFILE.location}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('recruiter')}
            className="link-underline label-mono text-[var(--surface-muted)] hover:text-[#14130F] focus-visible:text-[#14130F] transition-colors duration-300 min-h-[44px] px-1 inline-flex items-center cursor-pointer bg-transparent border-0"
          >
            Skip to Recruiter view →
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[1380px] mx-auto px-6 lg:px-12 py-10 flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
      >
        <div className="md:col-span-6 space-y-7">
          <div
            aria-label={PROFILE.availability}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF]"
          >
            <span className="w-2 h-2 rounded-[2px] bg-[#E8A33D]" aria-hidden="true" />
            <span className="label-mono text-[var(--surface-accent-text)]" aria-hidden="true">
              {badgeText}
            </span>
          </div>

          <div className="space-y-4">
            <MaskedLines
              as="h1"
              text={PROFILE.name}
              lines={['Narayan', 'Singh']}
              className="type-hero text-[#14130F] m-0"
            />
            <div ref={roleRef} className="space-y-3 mt-5">
              <p className="role-item font-['Space_Grotesk'] font-medium text-[20px] sm:text-[24px] leading-snug tracking-[-0.02em] text-[#14130F] m-0">
                Software Engineer · AI/ML, Backend, Full-stack
              </p>
              <p className="role-item type-body text-[#6B665C] max-w-[44ch] m-0 tabular-nums">
                {solvedCount} DSA problems solved · {projectsCount} AI/ML and full-stack projects
              </p>
            </div>
          </div>

          {/* TWO CONCISE, EQUAL NAVIGATION CARDS */}
          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate?.('explore')}
              className="gateway-card group text-left p-5 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#E8A33D] focus-visible:border-[#E8A33D] hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:scale-[0.98] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]" aria-label="01">
                  <span aria-hidden="true">{idxOneText}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="label-mono text-[#6B665C] group-hover:text-[#14130F] group-hover:translate-x-1 group-focus-visible:translate-x-1 transition-all duration-200"
                >
                  →
                </span>
              </div>
              <div className="space-y-1">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Explore the story
                </h2>
                <p className="label-mono text-[#6B665C] m-0">
                  8-chapter interactive tour
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.('recruiter')}
              className="gateway-card group text-left p-5 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#E8A33D] focus-visible:border-[#E8A33D] hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:scale-[0.98] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]" aria-label="02">
                  <span aria-hidden="true">{idxTwoText}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="label-mono text-[#6B665C] group-hover:text-[#14130F] group-hover:translate-x-1 group-focus-visible:translate-x-1 transition-all duration-200"
                >
                  →
                </span>
              </div>
              <div className="space-y-1">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Recruiter view
                </h2>
                <p className="label-mono text-[#6B665C] m-0">
                  Resume, skills, and projects
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* HERO ILLUSTRATION (Desktop: foreground over Constellation, ambient float + parallax) */}
        <div className="hidden md:flex md:col-span-6 justify-center items-center pointer-events-none">
          <div ref={heroWrapRef}>
            <div ref={heroParallaxRef}>
              <img
                src="/hero-developer.webp"
                alt="Illustration of Narayan Singh sitting with a laptop, briefcase, and coffee cup"
                width={600}
                height={600}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="ambient-float w-full max-w-[440px] lg:max-w-[500px] h-auto select-none"
              />
            </div>
          </div>
        </div>
      </main>

      {/* BOTTOM BAR */}
      <footer className="relative z-10 w-full border-t border-[var(--surface-hairline)]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="label-mono text-[var(--surface-muted)]">
            Shortcuts: 1 for Story · 2 for Recruiter
          </span>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline label-mono text-[var(--surface-muted)] hover:text-[#14130F] focus-visible:text-[#14130F] transition-colors min-h-[44px] inline-flex items-center"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline label-mono text-[var(--surface-muted)] hover:text-[#14130F] focus-visible:text-[#14130F] transition-colors min-h-[44px] inline-flex items-center"
            >
              LinkedIn ↗
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline label-mono text-[var(--surface-accent-text)] hover:opacity-80 transition-opacity min-h-[44px] inline-flex items-center"
            >
              Resume ↓
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
