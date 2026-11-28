import { useRef } from 'react'
import { PROFILE, SUMMARY } from '../../data/recruiterData'
import { Button, MaskedLines, SectionLabel } from '../ui'
import ConstellationSvg from '../constellation/ConstellationSvg'
import useScramble from '../../hooks/useScramble'
import useReveal from '../../hooks/useReveal'

export default function RecruiterHero() {
  const { text: availabilityText } = useScramble(PROFILE.availability, { duration: 500 })
  const metaRef = useRef(null)

  useReveal(metaRef, {
    selector: '.hero-reveal',
    y: 12,
    duration: 0.6,
    delay: 0.15,
    stagger: 0.08,
  })

  return (
    <section
      id="profile"
      className="relative py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
    >
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <SectionLabel number="01">
            <span aria-label={PROFILE.availability}>
              <span aria-hidden="true">{availabilityText}</span>
            </span>
          </SectionLabel>
          <span className="label-mono text-[var(--surface-muted)]">
            · {PROFILE.location}
          </span>
        </div>

        <div ref={metaRef} className="space-y-3">
          <MaskedLines
            as="h1"
            text={PROFILE.name}
            className="type-hero text-[var(--surface-text)] m-0"
          />
          <p className="hero-reveal font-['Space_Grotesk'] font-medium text-[20px] sm:text-[24px] leading-snug tracking-[-0.02em] text-[var(--surface-text)] m-0">
            {PROFILE.role} —{' '}
            <span className="text-[var(--surface-muted)]">
              {PROFILE.roleSubtitle}
            </span>
          </p>
          <p className="hero-reveal type-body text-[var(--surface-muted)] pt-2 m-0">
            {SUMMARY}
          </p>
          <div className="hero-reveal flex flex-wrap items-center gap-3 pt-4">
            <Button
              variant="primary"
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <span>Download resume</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </Button>
            <Button
              variant="ghost"
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </Button>
            <Button
              variant="ghost"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </Button>
            <Button variant="ghost" href={`mailto:${PROFILE.email}`}>
              Email ↗
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop-only static Constellation SVG accent (zero WebGL) */}
      <div
        className="hidden lg:block lg:col-span-5 h-[340px] rounded-[4px] border border-[var(--surface-hairline)] p-4 pointer-events-none"
        aria-hidden="true"
      >
        <ConstellationSvg chapter={8} theme="light" />
      </div>
    </section>
  )
}
