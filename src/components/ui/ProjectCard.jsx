import TagChip from './TagChip'
import useCountUp from '../../hooks/useCountUp'

function parseMetricValue(str) {
  const match = str?.match(/^([\d,]+(?:\.\d+)?)(.*)$/)
  if (!match) return null
  const rawNum = match[1].replace(/,/g, '')
  const num = parseFloat(rawNum)
  if (Number.isNaN(num)) return null
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0
  const hasCommas = match[1].includes(',')
  return { num, decimals, hasCommas, suffix: match[2] }
}

function MetricDisplay({ value, isMetric }) {
  const parsed = isMetric ? parseMetricValue(value) : null
  const { value: counted, ref } = useCountUp(parsed?.num ?? 0, {
    duration: 1100,
    decimals: parsed?.decimals ?? 0,
    scroll: true,
  })

  if (!parsed) {
    return <>{value}</>
  }

  const formatted = parsed.hasCommas
    ? Number(counted).toLocaleString('en-US', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      })
    : counted

  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      <span aria-hidden="true">
        {formatted}
        {parsed.suffix}
      </span>
    </span>
  )
}

function getProjectHighlight(project) {
  if (project.metrics && project.metrics.length > 0) {
    return {
      isMetric: true,
      value: project.metrics[0],
      caption: project.metrics.slice(1).join(' · ') || project.category,
    }
  }

  if (project.pipeline && project.pipeline.length >= 2) {
    return {
      isMetric: false,
      value: `${project.pipeline.length}-stage pipeline`,
      caption: `${project.pipeline[0]} → ${project.pipeline[project.pipeline.length - 1]}`,
    }
  }

  return {
    isMetric: false,
    value: project.live ? 'Live deployment' : project.category,
    caption: project.highlights?.[0] || project.category,
  }
}

export default function ProjectCard({
  project,
  active = false,
  compact = false,
  onSelect,
  className = '',
}) {
  const highlight = getProjectHighlight(project)
  const visibleTech = compact ? project.tech.slice(0, 5) : project.tech
  const interactive = typeof onSelect === 'function'

  const handleKeyDown = (e) => {
    if (!interactive) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(project, e.currentTarget)
    }
  }

  return (
    <article
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? (e) => onSelect(project, e.currentTarget) : undefined}
      onKeyDown={handleKeyDown}
      aria-label={interactive ? `Inspect details for ${project.name}` : undefined}
      className={`rounded-[4px] border transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] p-6 bg-transparent ${
        interactive ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)]' : ''
      } ${
        active
          ? 'border-[var(--accent)]'
          : 'border-[var(--surface-hairline)] hover:border-[var(--accent)]'
      } ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="space-y-3 flex-1 min-w-0">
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

          <h3 className="type-h3 text-[var(--surface-text)] m-0">
            {project.name}
          </h3>

          <p className="type-body text-[var(--surface-muted)] m-0">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {visibleTech.map((item) => (
              <TagChip key={item}>{item}</TagChip>
            ))}
          </div>
        </div>

        <div className="md:w-56 shrink-0 md:text-right border-t md:border-t-0 md:border-l border-[var(--surface-hairline)] pt-4 md:pt-0 md:pl-6 flex flex-col justify-between gap-3">
          <div>
            <div
              className={`font-['Space_Grotesk'] font-semibold tracking-[-0.02em] leading-tight ${
                highlight.isMetric
                  ? 'text-2xl text-[var(--surface-accent-text)]'
                  : 'text-xl text-[var(--surface-text)]'
              }`}
            >
              <MetricDisplay value={highlight.value} isMetric={highlight.isMetric} />
            </div>
            <p className="label-mono text-[var(--surface-muted)] mt-1.5 m-0">
              {highlight.caption}
            </p>
          </div>

          <div className="flex md:justify-end gap-4 pt-1">
            {interactive && (
              <span className="label-mono text-[var(--surface-text)] min-h-[44px] inline-flex items-center">
                Details →
              </span>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="label-mono text-[var(--surface-muted)] hover:text-[var(--surface-text)] transition-colors min-h-[44px] inline-flex items-center"
              >
                Code ↗
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 transition-opacity min-h-[44px] inline-flex items-center"
              >
                Live ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
