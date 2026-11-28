import { useState, useEffect, useRef } from 'react'
import Button from './Button'
import TagChip from './TagChip'

const repoCache = new Map()

function parseGitHubRepo(githubUrl) {
  if (!githubUrl) return null
  const match = githubUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/i)
  if (!match) return null
  return { owner: match[1], repo: match[2].replace(/\.git$/, '') }
}

export default function ProjectModal({ project, onClose, dark = false }) {
  const closeBtnRef = useRef(null)
  const dialogRef = useRef(null)
  const parsedRepo = parseGitHubRepo(project?.github)
  const cacheKey = parsedRepo ? `${parsedRepo.owner}/${parsedRepo.repo}` : null

  const [repoInfo, setRepoInfo] = useState(() =>
    cacheKey && repoCache.has(cacheKey) ? repoCache.get(cacheKey) : null
  )
  const [repoStatus, setRepoStatus] = useState(() =>
    !cacheKey ? 'none' : repoCache.has(cacheKey) ? 'loaded' : 'loading'
  )

  // Fetch live GitHub repo metadata
  useEffect(() => {
    if (!parsedRepo || !cacheKey) return
    if (repoCache.has(cacheKey)) {
      setRepoInfo(repoCache.get(cacheKey))
      setRepoStatus('loaded')
      return
    }

    const controller = new AbortController()
    setRepoStatus('loading')

    fetch(`https://api.github.com/repos/${parsedRepo.owner}/${parsedRepo.repo}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const info = {
          stars: data.stargazers_count ?? 0,
          forks: data.forks_count ?? 0,
          language: data.language || null,
          pushedAt: data.pushed_at ? new Date(data.pushed_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null,
          license: data.license?.spdx_id && data.license.spdx_id !== 'NOASSERTION' ? data.license.spdx_id : null,
          topics: Array.isArray(data.topics) ? data.topics.slice(0, 6) : [],
          description: data.description || null,
        }
        repoCache.set(cacheKey, info)
        setRepoInfo(info)
        setRepoStatus('loaded')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setRepoStatus('error')
        }
      })

    return () => controller.abort()
  }, [cacheKey]) // eslint-disable-line react-hooks/exhaustive-deps

  // Focus trap & Esc to close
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

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-[#040404]/75 flex items-start sm:items-center justify-center p-4 sm:p-8 overflow-y-auto"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className={`${
          dark ? 'theme-dark bg-[#040404] text-[#F2EFE8]' : 'theme-light bg-[#EBE7DF] text-[#14130F]'
        } w-full max-w-5xl my-auto rounded-[4px] border border-[var(--surface-hairline)] p-6 sm:p-10 space-y-6`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--surface-hairline)]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              {project.number && (
                <span className="label-mono text-[var(--surface-accent-text)]">
                  {project.number}
                </span>
              )}
              <span className="label-mono text-[var(--surface-muted)]">
                {project.category}
              </span>
            </div>
            <h2 id="project-modal-title" className="type-h2 text-[var(--surface-text)] m-0">
              {project.name}
            </h2>
          </div>

          <Button
            ref={closeBtnRef}
            variant="ghost"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0"
          >
            Close [Esc]
          </Button>
        </div>

        {/* 2-Column Body (fits cleanly without internal scroll on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <p className="type-body text-[var(--surface-muted)] m-0">
              {project.description}
            </p>

            {project.role && (
              <p className="text-[15px] text-[var(--surface-text)] m-0">
                <span className="label-mono text-[var(--surface-accent-text)] mr-2">Role:</span>
                {project.role}
              </p>
            )}

            {project.pipeline?.length > 0 && (
              <div className="p-4 rounded-[4px] border border-[var(--surface-hairline)] space-y-2">
                <span className="label-mono text-[var(--surface-muted)] block">
                  Architecture Pipeline
                </span>
                <div className="flex flex-wrap items-center gap-2 text-[14px] text-[var(--surface-text)] font-['Space_Grotesk'] font-medium">
                  {project.pipeline.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span>{step}</span>
                      {i < project.pipeline.length - 1 && (
                        <span className="text-[var(--surface-accent-text)]" aria-hidden="true">→</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.highlights?.length > 0 && (
              <div className="space-y-2.5">
                <span className="label-mono text-[var(--surface-muted)] block">
                  Engineering Highlights
                </span>
                <ul className="space-y-2 pl-5 m-0 list-disc text-[15px] leading-relaxed text-[var(--surface-text)]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: GitHub Repo, Tech Stack, Actions */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="p-5 rounded-[4px] border border-[var(--surface-hairline)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="label-mono text-[var(--surface-accent-text)]">
                    GitHub Repository
                  </span>
                  {cacheKey && (
                    <span className="label-mono text-[var(--surface-muted)] truncate">
                      {cacheKey}
                    </span>
                  )}
                </div>

                {repoStatus === 'none' && (
                  <p className="text-[14px] text-[var(--surface-muted)] m-0">
                    Repository link not listed for this project.
                  </p>
                )}

                {repoStatus === 'loading' && (
                  <p className="label-mono text-[var(--surface-muted)] m-0">
                    Fetching repository metadata…
                  </p>
                )}

                {repoStatus === 'error' && (
                  <p className="text-[14px] text-[var(--surface-muted)] m-0">
                    Live GitHub stats unavailable right now. Open the repository directly below.
                  </p>
                )}

                {repoStatus === 'loaded' && repoInfo && (
                  <div className="space-y-3">
                    {repoInfo.description && (
                      <p className="text-[14px] leading-relaxed text-[var(--surface-text)] m-0">
                        {repoInfo.description}
                      </p>
                    )}
                    <div className="grid grid-cols-2 gap-2 pt-1 label-mono text-[var(--surface-muted)]">
                      <span>Stars: <strong className="text-[var(--surface-text)]">{repoInfo.stars}</strong></span>
                      <span>Forks: <strong className="text-[var(--surface-text)]">{repoInfo.forks}</strong></span>
                      {repoInfo.language && (
                        <span>Lang: <strong className="text-[var(--surface-text)]">{repoInfo.language}</strong></span>
                      )}
                      {repoInfo.pushedAt && (
                        <span>Updated: <strong className="text-[var(--surface-text)]">{repoInfo.pushedAt}</strong></span>
                      )}
                      {repoInfo.license && (
                        <span>License: <strong className="text-[var(--surface-text)]">{repoInfo.license}</strong></span>
                      )}
                    </div>
                    {repoInfo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {repoInfo.topics.map((topic) => (
                          <TagChip key={topic}>{topic}</TagChip>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {project.tech?.length > 0 && (
                <div className="space-y-2.5">
                  <span className="label-mono text-[var(--surface-muted)] block">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <TagChip key={t}>{t}</TagChip>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[var(--surface-hairline)] flex flex-wrap gap-3">
              {project.github && (
                <Button
                  variant="primary"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub ↗
                </Button>
              )}
              {project.live && (
                <Button
                  variant="ghost"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Live ↗
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
