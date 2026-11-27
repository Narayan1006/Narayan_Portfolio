import { PROFILE, SUMMARY } from '../../data/recruiterData'
import { Button, SectionLabel } from '../ui'
import ConstellationSvg from '../constellation/ConstellationSvg'

export default function RecruiterHero() {
  return (
    <section
      id="profile"
      className="relative py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <SectionLabel number="01">{PROFILE.availability}</SectionLabel>
          <span className="label-mono text-[var(--surface-muted)]">
            · {PROFILE.location}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="type-hero text-[var(--surface-text)] m-0">
            {PROFILE.name}
          </h1>
          <p className="font-['Space_Grotesk'] font-medium text-[20px] sm:text-[24px] leading-snug tracking-[-0.02em] text-[var(--surface-text)] m-0">
            {PROFILE.role} —{' '}
            <span className="text-[var(--surface-muted)]">
              {PROFILE.roleSubtitle}
            </span>
          </p>
        </div>

        <p className="type-body text-[var(--surface-muted)] m-0">
          {SUMMARY}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            variant="primary"
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download resume ↓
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
