import { useState, useEffect, useRef } from 'react'
import {
  STORY_COPY,
  JOURNEY_MILESTONES,
  DOMAINS,
  STORY_PROJECTS,
  STORY_CERTIFICATES,
  EXPLORING_TOPICS,
  SOCIAL,
} from '../../data/storyData'
import {
  Button,
  CertificateCard,
  MaskedLines,
  ProjectCard,
  ProjectModal,
  SectionLabel,
  TagChip,
  TimelineNode,
} from '../ui'
import useReveal from '../../hooks/useReveal'

function CertificateLightbox({ certificate, onClose }) {
  const closeBtnRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    closeBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#040404]/90 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="theme-dark w-full max-w-2xl rounded-[4px] border border-[var(--surface-hairline)] bg-[#040404] text-[#F2EFE8] p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="label-mono text-[var(--surface-accent-text)]">
              {certificate.issuer} · {certificate.date}
            </span>
            <h3 id="cert-lightbox-title" className="type-h3 text-[#F2EFE8] m-0">
              {certificate.title}
            </h3>
          </div>
          <Button
            ref={closeBtnRef}
            variant="ghost"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="shrink-0"
          >
            Close [Esc]
          </Button>
        </div>

        <div className="rounded-[4px] border border-[var(--surface-hairline)] overflow-hidden bg-black">
          <img
            src={certificate.image}
            alt={certificate.alt || `${certificate.title} — ${certificate.issuer}`}
            width={certificate.width || 1024}
            height={certificate.height || 768}
            className="w-full max-h-[60vh] object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-[15px] text-[var(--surface-muted)] m-0">
            {certificate.detail}
            {certificate.credentialId ? ` · ID: ${certificate.credentialId}` : ''}
          </p>
          {certificate.verifyUrl && (
            <Button
              variant="primary"
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify ↗
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function StoryChapters({
  activeProjectIndex,
  onNavigate,
  onNavigateBack,
}) {
  const [selectedCert, setSelectedCert] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [marqueePaused, setMarqueePaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const lastFocusedRef = useRef(null)
  const chaptersRootRef = useRef(null)

  useReveal(chaptersRootRef, {
    selector: '.story-stagger',
    y: 12,
    duration: 0.6,
    stagger: 0.07,
    scroll: true,
    start: 'top 80%',
  })

  const openLightbox = (cert) => {
    lastFocusedRef.current = document.activeElement
    setSelectedCert(cert)
  }

  const closeLightbox = () => {
    setSelectedCert(null)
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.()
    })
  }

  const openProjectModal = (project, openerEl) => {
    lastFocusedRef.current = openerEl || document.activeElement
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.()
    })
  }

  return (
    <div ref={chaptersRootRef} className="relative z-20 w-full max-w-[1380px] mx-auto px-6 lg:px-12 pt-16">
      {/* 01 HELLO */}
      <section
        id="hello"
        data-section="hello"
        className="min-h-[82dvh] flex items-center py-16 sm:py-20"
      >
        <div className="w-full md:w-[45%] space-y-6">
          <SectionLabel number="01">Hello</SectionLabel>
          <MaskedLines
            as="h1"
            text={STORY_COPY.hello.title}
            lines={['Narayan', 'Singh']}
            className="type-hero text-[var(--surface-text)] m-0"
          />
          <p className="story-stagger font-['Space_Grotesk'] font-medium text-[22px] text-[var(--surface-text)] m-0">
            {STORY_COPY.hello.subtitle}
          </p>
          <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
            {STORY_COPY.hello.body}
          </p>
          <p className="story-stagger label-mono text-[var(--surface-muted)] pt-4 m-0">
            Scroll to trace the constellation ↓
          </p>
        </div>
      </section>

      {/* 02 IDENTITY */}
      <section
        id="identity"
        data-section="identity"
        className="min-h-[82dvh] flex items-center py-16 sm:py-20"
      >
        <div className="w-full md:w-[46%] space-y-7">
          <SectionLabel number="02">Identity</SectionLabel>
          <MaskedLines
            as="h2"
            text={STORY_COPY.identity.title}
            className="type-h2 text-[var(--surface-text)] m-0"
            scroll
          />
          <p className="story-stagger text-[19px] leading-[1.6] text-[var(--surface-text)] max-w-[48ch] m-0">
            {STORY_COPY.identity.body}
          </p>
          <div className="space-y-4 pt-2 border-t border-[var(--surface-hairline)]">
            {STORY_COPY.identity.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="story-stagger border-l-2 border-[var(--accent)] pl-4 py-0.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
              >
                <span className="label-mono text-[var(--surface-accent-text)] w-24 shrink-0">
                  {pillar.label}
                </span>
                <span className="text-[15px] text-[var(--surface-muted)]">
                  {pillar.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 JOURNEY */}
      <section
        id="journey"
        data-section="journey"
        className="py-20 sm:py-24 flex items-center"
      >
        <div className="w-full md:w-[45%] space-y-8">
          <div className="space-y-4">
            <SectionLabel number="03">Journey</SectionLabel>
            <MaskedLines
              as="h2"
              text={STORY_COPY.journey.title}
              className="type-h2 text-[var(--surface-text)] m-0"
              scroll
            />
            <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
              {STORY_COPY.journey.body}
            </p>
          </div>
          <div className="pt-2">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <div key={m.label} className="story-stagger">
                <TimelineNode
                  title={m.label}
                  subtitle={m.sub}
                  tag={m.tag}
                  active={Boolean(m.active)}
                  isLast={idx === JOURNEY_MILESTONES.length - 1}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 DOMAINS */}
      <section
        id="domains"
        data-section="domains"
        className="min-h-[82dvh] py-20 sm:py-24 flex items-center"
      >
        <div className="w-full md:w-[45%] space-y-6">
          <SectionLabel number="04">Domains</SectionLabel>
          <MaskedLines
            as="h2"
            text={STORY_COPY.domains.title}
            className="type-h2 text-[var(--surface-text)] m-0"
            scroll
          />
          <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
            {STORY_COPY.domains.foundation}
          </p>
          <div className="space-y-4 pt-2">
            {DOMAINS.map((domain) => (
              <div
                key={domain.key}
                className="story-stagger p-5 rounded-[4px] border border-[var(--surface-hairline)] space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="type-h3 text-[var(--surface-text)] m-0">
                    {domain.label}
                  </h3>
                </div>
                <p className="text-[15px] text-[var(--surface-muted)] m-0">
                  {domain.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {domain.tech.map((t) => (
                    <TagChip key={t}>{t}</TagChip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 PROJECTS */}
      <section
        id="projects"
        data-section="projects"
        className="py-20 sm:py-24"
      >
        <div className="w-full md:w-[45%] space-y-8">
          <div className="space-y-4">
            <SectionLabel number="05">Projects</SectionLabel>
            <MaskedLines
              as="h2"
              text={STORY_COPY.projects.title}
              className="type-h2 text-[var(--surface-text)] m-0"
              scroll
            />
            <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
              {STORY_COPY.projects.body}
            </p>
          </div>
          <div className="space-y-5">
            {STORY_PROJECTS.map((project, idx) => (
              <div key={project.id} data-project-index={idx} className="story-project-card story-stagger">
                <ProjectCard
                  project={project}
                  active={activeProjectIndex === idx}
                  onSelect={openProjectModal}
                  compact
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 CERTIFICATES */}
      <section
        id="certificates"
        data-section="certificates"
        className="min-h-[82dvh] py-20 sm:py-24 flex flex-col justify-center space-y-8"
      >
        <div className="w-full md:w-[55%] space-y-4">
          <SectionLabel number="06">Certificates</SectionLabel>
          <MaskedLines
            as="h2"
            text={STORY_COPY.certificates.title}
            className="type-h2 text-[var(--surface-text)] m-0"
            scroll
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
              {STORY_COPY.certificates.body}
            </p>
            <Button
              variant="ghost"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
            >
              {marqueePaused ? 'Play marquee ▶' : 'Pause marquee ⏸'}
            </Button>
          </div>
        </div>

        {/* Infinite marquee (pauses on hover/focus/toggle; scrollable row when paused or reduced motion) */}
        <div
          className={`marquee-wrap py-2 ${
            marqueePaused ? 'overflow-x-auto' : 'overflow-x-auto motion-safe:overflow-hidden'
          }`}
        >
          <div
            className="marquee-track gap-4"
            style={marqueePaused ? { animationPlayState: 'paused', animation: 'none' } : undefined}
          >
            {STORY_CERTIFICATES.map((cert) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                onClick={openLightbox}
              />
            ))}
            {!marqueePaused &&
              STORY_CERTIFICATES.map((cert) => (
                <CertificateCard
                  key={`${cert.id}-dup`}
                  certificate={cert}
                  onClick={openLightbox}
                  className="motion-reduce:hidden"
                />
              ))}
          </div>
        </div>
      </section>

      {/* 07 EXPLORING */}
      <section
        id="exploring"
        data-section="exploring"
        className="min-h-[82dvh] py-20 sm:py-24 flex items-center"
      >
        <div className="w-full md:w-[45%] space-y-6">
          <SectionLabel number="07">Exploring</SectionLabel>
          <MaskedLines
            as="h2"
            text={STORY_COPY.exploring.title}
            className="type-h2 text-[var(--surface-text)] m-0"
            scroll
          />
          <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
            {STORY_COPY.exploring.body}
          </p>
          <div className="space-y-3 pt-2">
            {EXPLORING_TOPICS.map((topic) => (
              <div
                key={topic.label}
                className="story-stagger p-4 rounded-[4px] border border-dashed border-[var(--surface-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
              >
                <span className="label-mono text-[var(--surface-text)]">
                  {topic.label}
                </span>
                <span className="text-[14px] text-[var(--surface-muted)]">
                  {topic.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 END */}
      <section
        id="end"
        data-section="end"
        className="min-h-[82dvh] py-20 sm:py-24 flex items-center"
      >
        <div className="w-full md:w-[48%] space-y-8 p-6 sm:p-8 rounded-[4px] border border-[var(--surface-hairline)] bg-[#040404]/90">
          <div className="space-y-4">
            <SectionLabel number="08">End</SectionLabel>
            <MaskedLines
              as="h2"
              text={STORY_COPY.end.title}
              className="type-h2 text-[var(--surface-text)] m-0"
              scroll
            />
            <p className="story-stagger type-body text-[var(--surface-muted)] m-0">
              {STORY_COPY.end.body}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              href={SOCIAL.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download resume ↓
            </Button>
            <Button
              variant="ghost"
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </Button>
            <Button
              variant="ghost"
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </Button>
            <Button variant="ghost" href={`mailto:${SOCIAL.email}`}>
              Email ↗
            </Button>
          </div>

          <div className="pt-4 border-t border-[var(--surface-hairline)] flex flex-wrap gap-6">
            <button
              type="button"
              onClick={() => onNavigate?.('recruiter')}
              className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 min-h-[44px] inline-flex items-center bg-transparent border-0 cursor-pointer p-0"
            >
              Switch to Recruiter view →
            </button>
            <button
              type="button"
              onClick={onNavigateBack}
              className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] min-h-[44px] inline-flex items-center bg-transparent border-0 cursor-pointer p-0"
            >
              Back to Gateway
            </button>
          </div>
        </div>
      </section>

      {selectedCert && (
        <CertificateLightbox certificate={selectedCert} onClose={closeLightbox} />
      )}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeProjectModal} dark />
      )}
    </div>
  )
}
