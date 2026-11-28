import { useRef } from 'react'
import { EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../../data/recruiterData'
import { SectionLabel, TagChip } from '../ui'
import useReveal from '../../hooks/useReveal'

export default function EducationSection() {
  const headerRef = useRef(null)
  useReveal(headerRef, { selector: '.sec-head', y: 12, stagger: 0.06, scroll: true, start: 'top 85%' })

  return (
    <section
      id="education"
      className="py-12 border-t border-[var(--surface-hairline)] space-y-6"
    >
      <div ref={headerRef} className="space-y-2">
        <div className="sec-head">
          <SectionLabel number="06">Education & Credentials</SectionLabel>
        </div>
        <h2 className="sec-head type-h2 text-[var(--surface-text)] m-0">
          Education, Certifications & Achievements
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Education + Achievements */}
        <div className="space-y-6">
          <article className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="type-h3 text-[var(--surface-text)] m-0">
                  {EDUCATION.degree}
                </h3>
                <p className="text-[16px] text-[var(--surface-accent-text)] font-medium mt-1 m-0">
                  {EDUCATION.institution} — {EDUCATION.location}
                </p>
              </div>
              <span className="label-mono text-[var(--surface-muted)] px-2.5 py-1 rounded-[4px] border border-[var(--surface-hairline)]">
                {EDUCATION.period}
              </span>
            </div>

            {EDUCATION.cgpa && (
              <p className="label-mono text-[var(--surface-text)] m-0">
                CGPA: <span className="text-[var(--surface-accent-text)]">{EDUCATION.cgpa}</span>
              </p>
            )}

            <div className="pt-3 border-t border-[var(--surface-hairline)] space-y-2">
              <span className="label-mono text-[var(--surface-muted)] block">
                Relevant Coursework
              </span>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <TagChip key={course}>{course}</TagChip>
                ))}
              </div>
            </div>
          </article>

          <div className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4">
            <h3 className="type-h3 text-[var(--surface-text)] m-0">
              Achievements
            </h3>
            <ul className="space-y-3 m-0 p-0 list-none">
              {ACHIEVEMENTS.map((ach) => (
                <li
                  key={ach.title}
                  className="pt-3 first:pt-0 border-t first:border-t-0 border-[var(--surface-hairline)]"
                >
                  <div className="font-medium text-[var(--surface-text)]">
                    {ach.title}
                  </div>
                  <p className="text-[15px] text-[var(--surface-muted)] mt-0.5 m-0">
                    {ach.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4">
          <h3 className="type-h3 text-[var(--surface-text)] m-0">
            Verified Certifications
          </h3>
          <div className="divide-y divide-[var(--surface-hairline)]">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="font-medium text-[var(--surface-text)]">
                    {cert.name}
                  </div>
                  <div className="label-mono text-[var(--surface-muted)] mt-0.5">
                    {cert.issuer}
                    {cert.year ? ` · ${cert.year}` : ''}
                    {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
                  </div>
                </div>

                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 min-h-[44px] px-2 inline-flex items-center shrink-0"
                  >
                    Verify ↗
                  </a>
                ) : (
                  <span className="label-mono text-[var(--surface-muted)] shrink-0">
                    {cert.type}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
