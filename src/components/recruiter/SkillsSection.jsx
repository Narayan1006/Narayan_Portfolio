import { useRef } from 'react'
import { SKILLS } from '../../data/recruiterData'
import { SectionLabel, TagChip } from '../ui'
import useReveal from '../../hooks/useReveal'

export default function SkillsSection() {
  const headerRef = useRef(null)
  useReveal(headerRef, { selector: '.sec-head', y: 12, stagger: 0.06, scroll: true, start: 'top 85%' })

  return (
    <section
      id="skills"
      className="py-12 border-t border-[var(--surface-hairline)] space-y-6"
    >
      <div ref={headerRef} className="space-y-2">
        <div className="sec-head">
          <SectionLabel number="05">Skills</SectionLabel>
        </div>
        <h2 className="sec-head type-h2 text-[var(--surface-text)] m-0">
          Technical Proficiency & Tooling
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Object.entries(SKILLS).map(([category, items]) => (
          <div
            key={category}
            className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--surface-hairline)]">
              <h3 className="label-mono text-[var(--surface-accent-text)] m-0">
                {category}
              </h3>
              <span className="label-mono text-[var(--surface-muted)]">
                {items.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <TagChip key={skill}>{skill}</TagChip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
