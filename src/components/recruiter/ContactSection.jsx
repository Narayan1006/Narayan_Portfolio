import { useState, useRef } from 'react'
import { PROFILE } from '../../data/recruiterData'
import { Button, SectionLabel } from '../ui'
import useReveal from '../../hooks/useReveal'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const headerRef = useRef(null)
  useReveal(headerRef, { selector: '.sec-head', y: 12, stagger: 0.06, scroll: true, start: 'top 85%' })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
      className="py-12 border-t border-[var(--surface-hairline)]"
    >
      <div className="p-8 sm:p-10 rounded-[4px] border border-[var(--surface-hairline)] space-y-6">
        <div ref={headerRef} className="space-y-2">
          <div className="sec-head">
            <SectionLabel number="07">Contact</SectionLabel>
          </div>
          <h2 className="sec-head type-h2 text-[var(--surface-text)] m-0">
            Get in touch
          </h2>
        </div>

        <p className="type-body text-[var(--surface-muted)] m-0">
          {PROFILE.availability}. Reach out directly for software engineering,
          AI/ML, or backend internships and roles.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="primary" href={`mailto:${PROFILE.email}`}>
            Email me →
          </Button>
          <Button variant="ghost" onClick={handleCopyEmail}>
            {copied ? 'Copied ✓' : 'Copy email'}
          </Button>
          <Button
            variant="ghost"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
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
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download resume ↓
          </Button>
        </div>

        <div className="pt-5 border-t border-[var(--surface-hairline)] flex flex-wrap gap-6 label-mono text-[var(--surface-muted)]">
          <span>
            Email:{' '}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[var(--surface-text)] hover:text-[var(--surface-accent-text)]"
            >
              {PROFILE.email}
            </a>
          </span>
          <span>
            Phone:{' '}
            <a
              href={`tel:${PROFILE.phone}`}
              className="text-[var(--surface-text)] hover:text-[var(--surface-accent-text)]"
            >
              {PROFILE.phone}
            </a>
          </span>
        </div>
      </div>
    </section>
  )
}
