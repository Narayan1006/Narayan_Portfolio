import { useRef } from 'react'
import { EXPERIENCE } from '../../data/recruiterData'
import { SectionLabel, TagChip } from '../ui'
import useReveal from '../../hooks/useReveal'

export default function ExperienceSection() {
  const headerRef = useRef(null)
  useReveal(headerRef, { selector: '.sec-head', y: 12, stagger: 0.06, scroll: true, start: 'top 85%' })

  return (
    <section
      id="experience"
      className="py-12 border-t border-[var(--surface-hairline)] space-y-6"
    >
      <div ref={headerRef} className="space-y-2">
        <div className="sec-head">
          <SectionLabel number="02">Experience</SectionLabel>
        </div>
        <h2 className="sec-head type-h2 text-[var(--surface-text)] m-0">
          Professional Experience
        </h2>
      </div>

      <div className="space-y-6">
        {EXPERIENCE.map((exp) => (
          <article
            key={exp.id}
            className="p-6 sm:p-8 rounded-[4px] border border-[var(--surface-hairline)] space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="label-mono text-[var(--surface-accent-text)]">
                  {exp.type} {exp.company ? `· ${exp.company}` : ''}
                </span>
                <h3 className="type-h3 text-[var(--surface-text)] m-0">
                  {exp.role}
                </h3>
                {exp.location && (
                  <p className="label-mono text-[var(--surface-muted)] m-0">
                    {exp.location}
                  </p>
                )}
              </div>

              <span className="label-mono text-[var(--surface-muted)] px-3 py-1.5 rounded-[4px] border border-[var(--surface-hairline)] self-start">
                {exp.period}
              </span>
            </div>

            {exp.description && (
              <p className="type-body text-[var(--surface-muted)] m-0">
                {exp.description}
              </p>
            )}

            {exp.bullets?.length > 0 && (
              <ul className="space-y-2 pl-5 m-0 list-disc text-[16px] leading-relaxed text-[var(--surface-text)]">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}

            {exp.tech?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {exp.tech.map((item) => (
                  <TagChip key={item}>{item}</TagChip>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
