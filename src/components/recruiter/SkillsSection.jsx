import { SKILLS } from '../../data/recruiterData'
import { SectionLabel, TagChip } from '../ui'

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 border-t border-[var(--surface-hairline)] space-y-8"
    >
      <div className="space-y-2">
        <SectionLabel number="05">Skills</SectionLabel>
        <h2 className="type-h2 text-[var(--surface-text)] m-0">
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
