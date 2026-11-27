import { useState, useEffect, lazy, Suspense } from 'react'
import { PROFILE, GATEWAY_PROOF } from '../data/recruiterData'
import { CONSTELLATION_GRAPH } from './constellation/constellationData'
import ConstellationSvg from './constellation/ConstellationSvg'
import useIsDesktop from '../hooks/useIsDesktop'

const Constellation = lazy(() => import('./constellation/Constellation'))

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

      {/* TOP BAR */}
      <header className="relative z-10 w-full border-b border-[var(--surface-hairline)]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-[4px] bg-[#14130F] text-[#EBE7DF] font-['Space_Grotesk'] font-semibold text-[13px] inline-flex items-center justify-center">
              N
            </span>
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
            className="label-mono text-[var(--surface-muted)] hover:text-[#14130F] transition-colors duration-300 min-h-[44px] px-2 inline-flex items-center cursor-pointer bg-transparent border-0"
          >
            Skip to Recruiter →
          </button>
        </div>
      </header>

      {/* MAIN EDITORIAL SPLIT */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-8 md:py-10 flex-1 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
      >
        {/* LEFT COLUMN */}
        <div className="md:col-span-6 space-y-7 gateway-enter">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] border border-[var(--surface-hairline)]">
            <span className="w-2 h-2 rounded-[2px] bg-[#E8A33D]" aria-hidden="true" />
            <span className="label-mono text-[var(--surface-accent-text)]">
              {PROFILE.availability}
            </span>
          </div>

          <div className="space-y-4">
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
              className="group text-left p-6 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#14130F] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-6 relative"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]">
                  01 / Interactive
                </span>
                <span className="w-2 h-2 rounded-[2px] bg-[var(--surface-hairline)] group-hover:bg-[#E8A33D] transition-colors" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Explore the story
                </h2>
                <p className="text-[15px] leading-relaxed text-[#6B665C] m-0">
                  8-chapter scroll narrative through systems, domains, and projects.
                </p>
              </div>
              <span className="label-mono text-[#14130F] group-hover:text-[var(--surface-accent-text)] transition-colors">
                Launch walkthrough →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.('recruiter')}
              className="group text-left p-6 rounded-[4px] border border-[var(--surface-hairline)] bg-[#EBE7DF] hover:border-[#14130F] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[44px] cursor-pointer flex flex-col justify-between gap-6 relative"
            >
              <div className="flex items-center justify-between w-full">
                <span className="label-mono text-[var(--surface-accent-text)]">
                  02 / Profile
                </span>
                <span className="w-2 h-2 rounded-[2px] bg-[var(--surface-hairline)] group-hover:bg-[#E8A33D] transition-colors" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h2 className="type-h3 text-[#14130F] m-0">
                  Recruiter view
                </h2>
                <p className="text-[15px] leading-relaxed text-[#6B665C] m-0">
                  Scannable experience, skills, verified credentials, and resume PDF.
                </p>
              </div>
              <span className="label-mono text-[#14130F] group-hover:text-[var(--surface-accent-text)] transition-colors">
                Open ATS profile →
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: FRAMED ARCHITECTURAL CONSTELLATION (Desktop only) */}
        {isDesktop && (
          <div
            className={`hidden md:flex md:col-span-6 h-[520px] lg:h-[580px] rounded-[4px] border border-[var(--surface-hairline)] relative overflow-hidden pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              canvasReady ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="label-mono text-[var(--surface-muted)]">
                SYSTEM GRAPH // {CONSTELLATION_GRAPH.nodes.length} NODES
              </span>
              <span className="label-mono text-[var(--surface-accent-text)]">
                AI/ML · BACKEND · FULL STACK
              </span>
            </div>

            <div className="w-full h-full">
              <Suspense fallback={null}>
                <Constellation chapter={8} theme="light" autoRotate />
              </Suspense>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
              <span className="label-mono text-[var(--surface-muted)]">
                {CONSTELLATION_GRAPH.edges.length} CONNECTIONS
              </span>
              <span className="label-mono text-[var(--surface-muted)]">
                SEEDED DETERMINISTIC
              </span>
            </div>
          </div>
        )}
      </main>

      {/* BOTTOM BAR */}
      <footer className="relative z-10 w-full border-t border-[var(--surface-hairline)]">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="label-mono text-[var(--surface-muted)]">
            Shortcuts: [1] Story · [2] Recruiter
          </span>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-[var(--surface-muted)] hover:text-[#14130F] transition-colors min-h-[44px] inline-flex items-center"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-[var(--surface-muted)] hover:text-[#14130F] transition-colors min-h-[44px] inline-flex items-center"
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
        </div>
      </footer>
    </div>
  )
}
