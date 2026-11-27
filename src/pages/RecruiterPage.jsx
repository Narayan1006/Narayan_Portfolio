import RecruiterNav from '../components/recruiter/RecruiterNav'
import RecruiterHero from '../components/recruiter/RecruiterHero'
import AtAGlance from '../components/recruiter/AtAGlance'
import ExperienceSection from '../components/recruiter/ExperienceSection'
import ProjectsSection from '../components/recruiter/ProjectsSection'
import DsaSection from '../components/recruiter/DsaSection'
import SkillsSection from '../components/recruiter/SkillsSection'
import EducationSection from '../components/recruiter/EducationSection'
import ContactSection from '../components/recruiter/ContactSection'
import { PROFILE } from '../data/recruiterData'

export default function RecruiterPage({ onNavigateBack, onNavigate }) {
  return (
    <div className="theme-light min-h-screen bg-[#EBE7DF] text-[#14130F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#14130F] focus:text-[#EBE7DF] label-mono"
      >
        Skip to content
      </a>

      <RecruiterNav onNavigateBack={onNavigateBack} onNavigate={onNavigate} />

      <main id="main-content" className="max-w-[1380px] mx-auto px-6 lg:px-12">
        <RecruiterHero />
        <AtAGlance />
        <ExperienceSection />
        <ProjectsSection />
        <DsaSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <footer className="py-8 border-t border-[var(--surface-hairline)]">
        <div className="max-w-[1380px] mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4 label-mono text-[var(--surface-muted)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>{PROFILE.roleSubtitle}</span>
        </div>
      </footer>
    </div>
  )
}
