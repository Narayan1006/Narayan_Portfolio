export default function StatBlock({
  value,
  caption,
  accent = false,
  className = '',
}) {
  return (
    <div
      className={`p-5 rounded-[4px] border border-[var(--surface-hairline)] ${className}`}
    >
      <div
        className={`font-['Space_Grotesk'] font-semibold text-[40px] sm:text-[48px] leading-none tracking-[-0.02em] ${
          accent ? 'text-[var(--surface-accent-text)]' : 'text-[var(--surface-text)]'
        }`}
      >
        {value}
      </div>
      <div className="label-mono text-[var(--surface-muted)] mt-2">
        {caption}
      </div>
    </div>
  )
}
