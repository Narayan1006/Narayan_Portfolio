import { PROJECTS } from '../../data/recruiterData'
import { ProjectCard, SectionLabel } from '../ui'

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-12 border-t border-[var(--surface-hairline)] space-y-6"
    >
      <div className="space-y-2">
        <SectionLabel number="03">Projects</SectionLabel>
        <h2 className="type-h2 text-[var(--surface-text)] m-0">
          Selected Systems & Projects
        </h2>
      </div>

      <div className="space-y-5">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
