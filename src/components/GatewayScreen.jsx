import { useState, useEffect, lazy, Suspense } from 'react'
import { PROFILE, GATEWAY_PROOF } from '../data/recruiterData'
import { SectionLabel } from './ui'
import ConstellationSvg from './constellation/ConstellationSvg'

const Constellation = lazy(() => import('./constellation/Constellation'))

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export default function GatewayScreen({ onNavigate }) {
  const isDesktop = useIsDesktop()
  const [canvasReady, setCanvasReady] = useState(false)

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
    <main className="theme-light relative min-h-screen w-full bg-[#EBE7DF] text-[#14130F] overflow-x-hidden flex flex-col justify-between">
      {/* MOBILE SVG CONSTELLATION (< 768px, never WebGL) */}
      <div
        className="md:hidden absolute inset-0 pointer-events-none opacity-45"
        aria-hidden="true"
      >
        <ConstellationSvg chapter={8} theme="light" />
      </div>

      {/* DESKTOP CONSTELLATION (constrained to right 48%, soft left mask so no hard edge) */}
      {isDesktop && (
        <div
          className={`hidden md:block absolute top-0 right-0 bottom-0 w-[48%] z-0 pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
          }}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Constellation chapter={8} theme="light" autoRotate />
          </Suspense>
        </div>
      )}

      {/* TOP BAR */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pt-8 flex items-center justify-between">
        <SectionLabel number="00">{PROFILE.location}</SectionLabel>
        <button
          type="button"
          onClick={() => onNavigate?.('recruiter')}
          className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors duration-300 min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0"
        >
          Skip animation →
        </button>
      </div>

      {/* MAIN CONTENT (Left column, usable immediately, never collides with right graph) */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 md:py-0 flex-1 flex items-center">
        <div className="w-full md:w-[46%] md:max-w-[540px] space-y-8 gateway-enter">
          <div className="space-y-4">
            <p className="label-mono text-[var(--surface-accent-text)] m-0">
              {PROFILE.availability}
            </p>
            <h1 className="type-hero text-[#14130F] m-0">
              {PROFILE.name}
            </h1>
            <p className="font-['Space_Grotesk'] font-medium text-[20px] sm:text-[24px] leading-snug tracking-[-0.02em] text-[#14130F] mt-5 mb-0">
              Software Engineer, AI/ML and Backend
            </p>
            <p className="type-body text-[#6B665C] max-w-[44ch] m-0">
              {GATEWAY_PROOF}
            </p>
          </div>

          {/* TWO EQUALLY PROMINENT NAVIGATION CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate?.('explore')}
              className="group text-left p-6 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#E8A33D] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]">
                  01 / Interactive
                </span>
                <span className="label-mono text-[#6B665C] group-hover:text-[#14130F] transition-colors">
                  →
                </span>
              </div>
              <div className="space-y-1.5">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Explore the story
                </h2>
                <p className="text-[15px] leading-relaxed text-[#6B665C] m-0">
                  8-chapter scroll narrative through systems, domains, and shipped projects.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.('recruiter')}
              className="group text-left p-6 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#E8A33D] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]">
                  02 / Profile
                </span>
                <span className="label-mono text-[#6B665C] group-hover:text-[#14130F] transition-colors">
                  →
                </span>
              </div>
              <div className="space-y-1.5">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Recruiter view
                </h2>
                <p className="text-[15px] leading-relaxed text-[#6B665C] m-0">
                  Scannable experience, skills, verified credentials, and resume PDF.
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <footer className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pb-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--surface-hairline)] pt-5">
        <span className="label-mono text-[var(--surface-muted)]">
          Press 1 for Story · 2 for Recruiter
        </span>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] inline-flex items-center"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] inline-flex items-center"
          >
            LinkedIn ↗
          </a>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 transition-opacity min-h-[44px] inline-flex items-center"
          >
            Resume ↓
          </a>
        </div>
      </footer>
    </main>
  )
}
