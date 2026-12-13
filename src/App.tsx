import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Send,
  X,
} from 'lucide-react'
import { CERTIFICATIONS, DSA, PARTICIPATIONS, PROFILE, PROJECTS, Project, SKILLS } from './portfolioData'
import BuddyPet from './buddy/BuddyPet'

const pageNames = ['Cover', 'Profile', 'Projects', 'OneOff', 'VeriHire AI', 'Experience', 'Contact']

function Fade({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <div className={`fade-item ${className}`} style={{ '--delay': `${delay}ms` } as React.CSSProperties}>{children}</div>
}

function PageLabel({ number, label }: { number: string; label: string }) {
  return <div className="page-label"><span>{number}</span><i /><strong>{label}</strong></div>
}

function Cover({ next }: { next: () => void }) {
  return (
    <section className="sheet sheet--cover" aria-labelledby="cover-title">
      <span className="corner corner--tr"><i className="availability-dot" /> Open to internships</span>
      <span className="corner corner--bl">01 / 07</span>
      <div className="cover-center">
        <Fade><h1 id="cover-title">Narayan <span>Singh</span></h1></Fade>
        <Fade delay={80}><p>Software Engineer <b>·</b> AI/ML, Backend &amp; Full-stack <b>·</b> Ghaziabad, India</p></Fade>
      </div>
      <button className="begin" onClick={next}>
        <span>Explore my work</span>
        <ArrowDown size={16} aria-hidden="true" />
      </button>
    </section>
  )
}

function ProfilePage() {
  return (
    <section className="sheet about-sheet" aria-labelledby="about-title">
      <PageLabel number="02" label="Profile" />
      <div className="about-grid">
        <Fade className="proof-card">
          <span className="proof-kicker">Engineering profile</span>
          <strong>343</strong>
          <p>DSA problems solved across<br />algorithms and competitive programming.</p>
          <div className="proof-grid">
            <div><b>{DSA.contests}</b><span>contests</span></div>
            <div><b>{DSA.activeDays}</b><span>active days</span></div>
            <div><b>{DSA.maxStreak}</b><span>max streak</span></div>
          </div>
          <div className="code-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </Fade>
        <div className="about-copy">
          <Fade><p className="kicker">A little about me</p></Fade>
          <Fade delay={80}><h2 id="about-title">I build software where <em>AI meets backend engineering.</em></h2></Fade>
          <Fade delay={160}><p className="body-copy">I’m a third-year Computer Science undergraduate building end-to-end systems across ML pipelines, LLM applications, REST APIs, and SQL and vector databases. I care about systems that are measurable, explainable, and useful beyond the demo.</p></Fade>
          <Fade delay={240}><p className="philosophy">From model to API to interface—make the whole system work.</p></Fade>
        </div>
      </div>
      <Fade delay={300} className="facts">
        <div><span>Based in</span><strong>Ghaziabad, India</strong></div>
        <div><span>Education</span><strong>B.Tech CSE · 8.02 CGPA</strong></div>
        <div><span>Current focus</span><strong>AI engineering &amp; backend systems</strong></div>
      </Fade>
    </section>
  )
}

function ProjectMiniature({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="project-mini project-mini--photo">
        <img src={project.image} alt={`${project.name} preview`} />
      </div>
    )
  }
  return (
    <div className={`project-mini project-mini--${project.tone}`}>
      <div className="mini-top"><span>{project.category}</span><i /></div>
      <strong>{project.name}</strong>
      <div className="mini-pipeline">
        {project.pipeline.slice(0, 4).map((step, index) => <span key={step}>{step}{index < 3 && <i />}</span>)}
      </div>
      <p>{project.metrics[0]}</p>
    </div>
  )
}

function ProjectIndex({ goTo, onInspect }: { goTo: (page: number) => void; onInspect: (project: Project) => void }) {
  const [hovered, setHovered] = useState(0)
  const openProject = (project: Project) => {
    if (project.featuredPage !== undefined) goTo(project.featuredPage)
    else onInspect(project)
  }

  return (
    <section className="sheet work-sheet" aria-labelledby="work-title">
      <PageLabel number="03" label="Selected systems" />
      <div className="work-heading">
        <Fade><h2 id="work-title">Six systems.<br /><em>One through-line.</em></h2></Fade>
        <Fade delay={80}><p>Applied AI, ranking, digital twins, on-device inference, and automation—built from data layer to interface.</p></Fade>
      </div>
      <div className="project-index">
        {PROJECTS.map((project, index) => (
          <button
            key={project.id}
            className="project-row"
            onClick={() => openProject(project)}
            onMouseEnter={() => setHovered(index)}
            onFocus={() => setHovered(index)}
            aria-label={`${project.name}, ${project.category}${project.featuredPage !== undefined ? ', view case study' : ', view project details'}`}
          >
            <span>{project.number}</span>
            <strong>{project.name}</strong>
            <em>{project.category} · {project.tech.slice(0, 2).join(', ')}</em>
            <ArrowUpRight size={20} />
          </button>
        ))}
        <div className="project-preview" aria-hidden="true">
          <ProjectMiniature key={PROJECTS[hovered].id} project={PROJECTS[hovered]} />
          <span>{PROJECTS[hovered].number} / 06</span>
        </div>
      </div>
    </section>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="project-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
      <div className="project-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-top">
          <span className="modal-badge">{project.number} / {project.category}</span>
          <button className="modal-close" onClick={onClose} aria-label="Close project details">
            <X size={16} /> <span>Close</span>
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-copy">
            <h3 id="modal-project-title">{project.name}</h3>
            <p className="modal-tagline">{project.tagline}</p>
            <p className="modal-desc">{project.description}</p>

            <ul className="modal-highlights">
              {project.highlights.map((item) => (
                <li key={item}><i aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>

            <div className="tech-chips">
              {project.tech.map((t) => <span key={t}>{t}</span>)}
            </div>

            <div className="case-actions">
              {project.live && (
                <a className="button button--primary" href={project.live} target="_blank" rel="noreferrer">
                  View live <ExternalLink size={15} />
                </a>
              )}
              {project.github && (
                <a className="button button--secondary" href={project.github} target="_blank" rel="noreferrer">
                  <Github size={15} /> View code
                </a>
              )}
            </div>
          </div>

          <div className="modal-visual">
            <CaseVisual project={project} caption={`${project.name} / ${project.category}`} />
          </div>
        </div>
      </div>
    </div>
  )
}

function PipelineVisual({ project }: { project: Project }) {
  return (
    <div className={`pipeline-visual pipeline-visual--${project.tone}`} role="img" aria-label={`${project.name} processing pipeline`}>
      <div className="pipeline-header">
        <span><i /> System pipeline</span>
        <b>{project.number}</b>
      </div>
      <div className="pipeline-name"><small>{project.category}</small><strong>{project.name}</strong></div>
      <div className="pipeline-flow">
        {project.pipeline.map((step, index) => (
          <div key={step} className={index === project.pipeline.length - 1 ? 'is-result' : ''}>
            <span>{String(index + 1).padStart(2, '0')}</span><b>{step}</b>
          </div>
        ))}
      </div>
      <div className="pipeline-metrics">{project.metrics.map(metric => <span key={metric}>{metric}</span>)}</div>
    </div>
  )
}

function CaseVisual({ project, caption }: { project: Project; caption: string }) {
  const [mode, setMode] = useState<'preview' | 'pipeline'>(project.image ? 'preview' : 'pipeline')

  return (
    <Fade className="case-visual">
      {project.image && (
        <div className="visual-toggle" role="tablist" aria-label={`${project.name} view mode`}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'preview'}
            className={mode === 'preview' ? 'is-active' : ''}
            onClick={() => setMode('preview')}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pipeline'}
            className={mode === 'pipeline' ? 'is-active' : ''}
            onClick={() => setMode('pipeline')}
          >
            Pipeline
          </button>
        </div>
      )}

      {mode === 'preview' && project.image ? (
        <a
          href={project.live || project.github || '#'}
          target="_blank"
          rel="noreferrer"
          className="case-screenshot-link"
          aria-label={`Open ${project.name} live app`}
        >
          <img
            src={project.image}
            alt={`${project.name} workspace preview`}
            className="case-screenshot"
            loading="lazy"
          />
        </a>
      ) : (
        <PipelineVisual project={project} />
      )}
      <span className="image-caption">{caption}</span>
    </Fade>
  )
}

function OneOffProject() {
  const project = PROJECTS[0]
  return (
    <section className="sheet project-sheet" aria-labelledby="oneoff-title">
      <PageLabel number="04" label="Featured project" />
      <div className="case-grid">
        <CaseVisual project={project} caption="OneOff / Single-owner drop archive" />
        <div className="case-copy">
          <Fade><p className="kicker">Full-Stack Systems · Java 21 + Spring Boot 4</p><h2 id="oneoff-title">One<em>Off</em></h2></Fade>
          <Fade delay={80}><p className="case-summary">{project.tagline} Free live demo using simulated confirmation.</p></Fade>
          <Fade delay={160} className="case-meta"><div><span>Invariant</span><strong>Row locking + partial unique index</strong></div><div><span>Stack</span><strong>Spring Boot 4, PostgreSQL 16, Caddy</strong></div></Fade>
          <Fade delay={240}><ol className="case-steps">
            <li><span>01</span><p><b>Lock</b>Deterministic SELECT ... FOR UPDATE + Idempotency-Key prevent concurrent double-claims.</p></li>
            <li><span>02</span><p><b>Secure</b>In-memory JWT + rotating HttpOnly refresh cookies, zip-slip checks, and pre-drop 404 redaction.</p></li>
            <li><span>03</span><p><b>Archive</b>10-minute hold &amp; simulated confirmation deliver the source zip and seal the drop permanently.</p></li>
          </ol></Fade>
          <Fade delay={320} className="outcome"><strong>275</strong><span>automated tests<br />0 axe-core issues</span></Fade>
          <Fade delay={360} className="tech-chips">{project.tech.slice(0, 8).map(t => <span key={t}>{t}</span>)}</Fade>
          <Fade delay={400} className="case-actions"><a className="button button--primary" href={project.live!} target="_blank" rel="noreferrer">View live <ExternalLink size={15} /></a><a className="button button--secondary" href={project.github!} target="_blank" rel="noreferrer"><Github size={15} /> View code</a></Fade>
        </div>
      </div>
    </section>
  )
}

function VeriHireProject() {
  const project = PROJECTS[1]
  return (
    <section className="sheet project-sheet project-sheet--reverse" aria-labelledby="verihire-title">
      <PageLabel number="05" label="Featured project" />
      <div className="case-grid">
        <CaseVisual project={project} caption="VeriHire / Evidence before verdict" />
        <div className="case-copy">
          <Fade><p className="kicker">AI Engineering · Full-stack system</p><h2 id="verihire-title">VeriHire <em>AI</em></h2></Fade>
          <Fade delay={80}><p className="case-summary">{project.tagline}</p></Fade>
          <Fade delay={160} className="case-meta"><div><span>Architecture</span><strong>Three verification layers</strong></div><div><span>Stack</span><strong>FastAPI, ChromaDB, Llama</strong></div></Fade>
          <Fade delay={240}><ol className="case-steps">
            <li><span>01</span><p><b>Retrieve</b>Resume-to-job matching through semantic embeddings.</p></li>
            <li><span>02</span><p><b>Verify</b>Live GitHub evidence checks claimed experience.</p></li>
            <li><span>03</span><p><b>Reason</b>LLM produces an explainable hire, review, or reject verdict.</p></li>
          </ol></Fade>
          <Fade delay={320} className="outcome"><strong>3</strong><span>verification<br />layers</span></Fade>
          <Fade delay={360} className="tech-chips">{project.tech.map(t => <span key={t}>{t}</span>)}</Fade>
          <Fade delay={400} className="case-actions"><a className="button button--primary" href={project.live!} target="_blank" rel="noreferrer">View live <ExternalLink size={15} /></a><a className="button button--secondary" href={project.github!} target="_blank" rel="noreferrer"><Github size={15} /> View code</a></Fade>
        </div>
      </div>
    </section>
  )
}

function ExperiencePage() {
  return (
    <section className="sheet practice-sheet" aria-labelledby="practice-title">
      <PageLabel number="06" label="Experience &amp; skills" />
      <div className="practice-grid">
        <div>
          <Fade><h2 id="practice-title">Built across the<br /><em>whole stack.</em></h2></Fade>
          <Fade delay={80} className="skill-columns">
            {SKILLS.map(group => <div key={group.label}><span>{group.label}</span>{group.items.map(item => <p key={item}>{item}</p>)}</div>)}
          </Fade>
          <Fade delay={140} className="practice-actions">
            <a className="button button--primary" href="/Narayan_resume.pdf" download="Narayan_Singh_Resume.pdf">
              <Download size={15} /> Download résumé
            </a>
          </Fade>
        </div>
        <Fade delay={160} className="timeline-wrap">
          <p className="kicker">Experience &amp; education</p>
          <div className="timeline">
            <div><i /><span>2026</span><strong>Software Engineering Intern · Yukti Software</strong><p>Built React LMS interfaces and five Spring Boot REST APIs across PostgreSQL and H2 persistence.</p></div>
            <div><i /><span>2024 — 2028</span><strong>B.Tech, Computer Science &amp; Engineering</strong><p>ABES Engineering College · Current CGPA 8.02 / 10.0.</p></div>
          </div>

          <div className="creds-grid">
            <div>
              <p className="kicker">Certifications</p>
              <div className="cred-list">
                {CERTIFICATIONS.map((c) => (
                  <a key={c.name} className="cred-item" href={c.file} target="_blank" rel="noreferrer">
                    <strong>{c.name}</strong>
                    <span>{c.issuer} <ArrowUpRight size={11} /></span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="kicker">Participations</p>
              <div className="cred-list">
                {PARTICIPATIONS.map((p) =>
                  p.file ? (
                    <a key={p.name} className="cred-item" href={p.file} target="_blank" rel="noreferrer">
                      <strong>{p.name}</strong>
                      <span>{p.detail} <ArrowUpRight size={11} /></span>
                    </a>
                  ) : (
                    <div key={p.name} className="cred-item">
                      <strong>{p.name}</strong>
                      <span>{p.detail}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </Fade>
      </div>
      <Fade delay={240} className="quote proof-quote">
        <blockquote><strong>343</strong> problems solved · <strong>25</strong> contests · <strong>6</strong> shipped AI/ML and full-stack projects.</blockquote>
        <p>Proof of work · Updated 2026</p>
      </Fade>
    </section>
  )
}

function Contact({ start }: { start: () => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'draft'>('idle')
  const [fallbackMailto, setFallbackMailto] = useState('')
  const [draftText, setDraftText] = useState('')
  const [copiedField, setCopiedField] = useState<'email' | 'note' | null>(null)

  const copyText = async (text: string, field: 'email' | 'note') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000)
    } catch {
      /* clipboard may be blocked in insecure contexts */
    }
  }

  const submitMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const formEl = event.currentTarget
    const form = new FormData(formEl)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()

    const subject = encodeURIComponent(`Portfolio note from ${name}`)
    const formattedBody = `${message}\n\nFrom: ${name} <${email}>`
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(formattedBody)}`
    setFallbackMailto(mailtoUrl)
    setDraftText(`To: ${PROFILE.email}\nSubject: Portfolio note from ${name}\n\n${formattedBody}`)

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
    if (web3Key) {
      setStatus('sending')
      const controller = new AbortController()
      const timer = window.setTimeout(() => controller.abort(), 7000)
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            message,
            subject: `Portfolio note from ${name}`,
          }),
        })
        const data = await response.json().catch(() => null)
        if (!response.ok || !data?.success) throw new Error('Form request failed')
        setStatus('sent')
        formEl.reset()
        return
      } catch {
        // Fall through to reliable mailto + copy fallback
      } finally {
        window.clearTimeout(timer)
      }
    }

    window.location.href = mailtoUrl
    setStatus('draft')
    formEl.reset()
  }

  return (
    <section className="sheet contact-sheet" aria-labelledby="contact-title">
      <PageLabel number="07" label="Contact" />
      <div className="contact-grid">
        <div className="contact-copy">
          <Fade><p className="kicker">Open to software engineering internships</p><h2 id="contact-title">Let’s build<br /><em>something useful.</em></h2></Fade>
          <Fade delay={80} className="contact-actions"><a className="email-pill" href={`mailto:${PROFILE.email}`}>{PROFILE.email} <ArrowUpRight size={20} /></a><a className="button button--secondary" href="/Narayan_resume.pdf" download="Narayan_Singh_Resume.pdf"><Download size={15} /> Download résumé</a></Fade>
          <Fade delay={160} className="socials"><a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={13} /> LinkedIn</a><a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={13} /> GitHub</a><a href="https://codolio.com/profile/Narayan_1006" target="_blank" rel="noreferrer">Codolio</a></Fade>
        </div>
        <Fade delay={160} className="form-wrap">
          {status === 'sent' ? (
            <div className="form-success" role="status">
              <Check size={28} />
              <h3>Message sent.</h3>
              <p>Thanks for reaching out—Narayan will get back to you soon.</p>
              <button
                type="button"
                className="button button--secondary"
                style={{ marginTop: 18 }}
                onClick={() => setStatus('idle')}
              >
                Send another note
              </button>
            </div>
          ) : status === 'draft' ? (
            <div className="form-success" role="status">
              <Mail size={28} />
              <h3>Email draft ready.</h3>
              <p>Your mail app should open with this note pre-filled. If not, copy the address or message below.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 16 }}>
                <a className="button button--primary" href={fallbackMailto}>
                  Open mail app <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => copyText(PROFILE.email, 'email')}
                >
                  {copiedField === 'email' ? 'Email copied!' : 'Copy email'}
                </button>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => copyText(draftText, 'note')}
                >
                  {copiedField === 'note' ? 'Message copied!' : 'Copy message'}
                </button>
              </div>
              <button
                type="button"
                className="back-start"
                style={{ position: 'static', marginTop: 14 }}
                onClick={() => setStatus('idle')}
              >
                Write another note
              </button>
            </div>
          ) : (
            <form onSubmit={submitMessage}>
              <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
              <label>Message<textarea name="message" placeholder="Role, project, or just a hello..." rows={4} required /></label>
              <button className="button button--primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send message'} <Send size={15} />
              </button>
            </form>
          )}
        </Fade>
      </div>
      <button className="back-start" onClick={start}>Back to start <ArrowRight size={14} /></button>
    </section>
  )
}

function Portfolio() {
  const [current, setCurrent] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const wheelLockUntil = useRef(0)
  const wheelAccum = useRef(0)
  const wheelLastEvent = useRef(0)

  const goTo = useCallback((page: number) => {
    const bounded = Math.max(0, Math.min(pageNames.length - 1, page))
    setCurrent(previous => {
      setDirection(bounded >= previous ? 'forward' : 'back')
      return bounded
    })
    setMenuOpen(false)
    setInspectedProject(null)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const previous = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setInspectedProject(null)
        return
      }
      if (menuOpen || inspectedProject || ['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName)) return
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key)) { event.preventDefault(); next() }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) { event.preventDefault(); previous() }
      if (event.key === 'Home') goTo(0)
      if (event.key === 'End') goTo(6)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, inspectedProject, menuOpen, next, previous])

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (menuOpen || inspectedProject) return
      const target = event.target as HTMLElement | null
      if (target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.closest('.yolk-panel, .project-modal, .index-menu'))) {
        return
      }

      const now = Date.now()
      if (now < wheelLockUntil.current) {
        wheelAccum.current = 0
        return
      }

      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      if (Math.abs(delta) < 2) return

      // Respect inner sheet scroll on compact screens before changing page
      const activeSheet = document.querySelector('#active-page .sheet') as HTMLElement | null
      if (activeSheet && activeSheet.scrollHeight > activeSheet.clientHeight + 12) {
        const atTop = activeSheet.scrollTop <= 4
        const atBottom = activeSheet.scrollTop + activeSheet.clientHeight >= activeSheet.scrollHeight - 8
        if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
          wheelAccum.current = 0
          return
        }
      }

      // Reset accumulator if user paused between gestures (>160ms) or reversed direction
      if (now - wheelLastEvent.current > 160 || Math.sign(delta) !== Math.sign(wheelAccum.current)) {
        wheelAccum.current = 0
      }
      wheelLastEvent.current = now
      wheelAccum.current += delta

      if (Math.abs(wheelAccum.current) < 42) return

      const dir = wheelAccum.current > 0 ? 1 : -1
      wheelAccum.current = 0
      wheelLockUntil.current = now + 620
      if (dir > 0) next()
      else previous()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [inspectedProject, menuOpen, next, previous])

  const pages = [
    <Cover next={next} />,
    <ProfilePage />,
    <ProjectIndex goTo={goTo} onInspect={setInspectedProject} />,
    <OneOffProject />,
    <VeriHireProject />,
    <ExperiencePage />,
    <Contact start={() => goTo(0)} />,
  ]

  return (
    <main
      className={`portfolio direction-${direction}`}
      onTouchStart={event => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY } }}
      onTouchEnd={event => {
        if (!touchStart.current) return
        const touch = event.changedTouches[0]
        const dx = touch.clientX - touchStart.current.x
        const dy = touch.clientY - touchStart.current.y
        touchStart.current = null
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 56) {
          const isVertical = Math.abs(dy) > Math.abs(dx)
          const activeSheet = document.querySelector('#active-page .sheet') as HTMLElement | null
          if (isVertical && activeSheet && activeSheet.scrollHeight > activeSheet.clientHeight + 4) {
            const atTop = activeSheet.scrollTop <= 2
            const atBottom = activeSheet.scrollTop + activeSheet.clientHeight >= activeSheet.scrollHeight - 2
            if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) return
          }
          if (isVertical ? dy < 0 : dx < 0) next()
          else previous()
        }
      }}
    >
      <a className="skip-link" href="#active-page">Skip to active page</a>
      <div className="page-stack" aria-live="polite">
        {pages.map((page, index) => {
          const state = index === current ? 'active' : index < current ? 'past' : 'future'
          const stackOffset = state === 'future' ? Math.min(index - current, 4) : state === 'past' ? Math.min(current - index, 3) : 0
          return (
            <div
              id={state === 'active' ? 'active-page' : undefined}
              className={`page-layer page-layer--${state}`}
              style={{
                zIndex: state === 'future' ? pages.length - index : index + 10,
                '--stack-offset': stackOffset,
              } as React.CSSProperties}
              aria-hidden={state !== 'active'}
              inert={state !== 'active'}
              key={pageNames[index]}
            >
              {page}
            </div>
          )
        })}
      </div>

      {current > 0 && (
        <>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open page menu"><Menu size={17} /><span>Menu</span></button>
          <nav className="dot-nav" aria-label="Page navigation">{pageNames.map((name, index) => <button key={name} className={index === current ? 'is-active' : ''} onClick={() => goTo(index)} aria-label={`Go to ${name}`} aria-current={index === current ? 'page' : undefined} />)}</nav>
          <div className="bottom-nav">
            <button onClick={previous} disabled={current === 0} aria-label="Previous page"><ArrowLeft size={18} /></button>
            <span>{String(current + 1).padStart(2, '0')} <i /> 07</span>
            <button onClick={next} disabled={current === 6} aria-label="Next page"><ArrowRight size={18} /></button>
          </div>
        </>
      )}

      <div className={`index-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="menu-top"><span>Index / 2026</span><button onClick={() => setMenuOpen(false)} aria-label="Close page menu"><X size={20} /> Close</button></div>
        <nav aria-label="Portfolio index">
          {pageNames.map((name, index) => <button key={name} onClick={() => goTo(index)} className={index === current ? 'is-current' : ''}><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong><ArrowUpRight /></button>)}
        </nav>
        <div className="menu-footer">
          <p>Software Engineer · AI/ML · Backend · Full-stack<br />Ghaziabad, India</p>
          <a className="button button--primary" href="/Narayan_resume.pdf" download="Narayan_Singh_Resume.pdf">
            <Download size={14} /> Download résumé
          </a>
        </div>
      </div>

      {inspectedProject && (
        <ProjectModal project={inspectedProject} onClose={() => setInspectedProject(null)} />
      )}

      <BuddyPet currentPage={current} onNavigate={goTo} />
    </main>
  )
}

export default Portfolio
