import { EDUCATION, PROJECTS, CERTIFICATIONS } from '../../data/recruiterData'
import { dsa } from '../../data/dsa'
import { StatBlock } from '../ui'

export default function AtAGlance() {
  const cgpaValue = EDUCATION.cgpa.split('/')[0].trim()

  const stats = [
    { value: cgpaValue, caption: 'B.Tech CGPA (/10.0)', accent: true },
    { value: String(dsa.totals.solved), caption: 'DSA & CP Solved', accent: false },
    { value: String(PROJECTS.length), caption: 'Shipped & Built Projects', accent: false },
    { value: String(CERTIFICATIONS.length), caption: 'Verified Credentials', accent: false },
  ]

  return (
    <section aria-label="At a glance" className="pb-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatBlock
            key={stat.caption}
            value={stat.value}
            caption={stat.caption}
            accent={stat.accent}
          />
        ))}
      </div>
    </section>
  )
}
