export default function SectionLabel({ number, children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {number && (
        <span className="label-mono text-[var(--surface-accent-text)]">
          {number}
        </span>
      )}
      <span className="label-mono text-[var(--surface-muted)]">
        {children}
      </span>
    </div>
  )
}
