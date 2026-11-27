import { useState, useRef } from 'react'
import { PROJECTS } from '../../data/recruiterData'
import { ProjectCard, ProjectModal, SectionLabel } from '../ui'

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null)
  const openerRef = useRef(null)

  const handleOpen = (project, openerEl) => {
    openerRef.current = openerEl || document.activeElement
    setSelectedProject(project)
  }

  const handleClose = () => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      openerRef.current?.focus?.()
    })
  }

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
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={handleOpen}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleClose} />
      )}
    </section>
  )
}
