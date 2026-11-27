export default function TimelineNode({
  title,
  subtitle,
  tag,
  active = false,
  isLast = false,
  className = '',
}) {
  return (
    <div className={`relative pl-7 ${isLast ? 'pb-0' : 'pb-6'} ${className}`}>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-3 bottom-0 w-px bg-[var(--surface-hairline)]"
        />
      )}

      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 w-[11px] h-[11px] rounded-[4px] border ${
          active
            ? 'bg-[var(--accent)] border-[var(--accent)]'
            : 'bg-[var(--surface-bg)] border-[var(--surface-hairline)]'
        }`}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-['Space_Grotesk'] font-medium text-[18px] leading-snug tracking-[-0.01em] text-[var(--surface-text)] m-0">
          {title}
        </h3>
        {tag && (
          <span
            className={`label-mono ${
              active ? 'text-[var(--surface-accent-text)]' : 'text-[var(--surface-muted)]'
            }`}
          >
            {tag}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-[15px] leading-relaxed text-[var(--surface-muted)] mt-1 m-0">
          {subtitle}
        </p>
      )}
    </div>
  )
}
