import { useState } from 'react'
import { PROFILE } from '../../data/recruiterData'
import { Button, SectionLabel } from '../ui'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
      className="py-16 border-t border-[var(--surface-hairline)]"
    >
      <div className="p-8 sm:p-10 rounded-[4px] border border-[var(--surface-hairline)] space-y-6">
        <SectionLabel number="07">Contact</SectionLabel>

        <h2 className="type-h2 text-[var(--surface-text)] m-0">
          Get in touch
        </h2>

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
