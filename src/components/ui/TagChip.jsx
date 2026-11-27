export default function TagChip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[4px] border border-[var(--surface-hairline)] label-mono text-[12px] text-[var(--surface-muted)] bg-transparent whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  )
}
