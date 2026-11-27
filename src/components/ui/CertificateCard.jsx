export default function CertificateCard({
  certificate,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={() => onClick?.(certificate)}
      className={`group text-left w-[280px] sm:w-[320px] shrink-0 rounded-[4px] border border-[var(--surface-hairline)] hover:border-[var(--accent)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] p-4 bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${className}`}
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--surface-hairline)] mb-3 bg-black/10">
        <img
          src={certificate.image}
          alt={certificate.alt || `${certificate.title} — ${certificate.issuer}`}
          width={certificate.width || 1024}
          height={certificate.height || 768}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="label-mono text-[var(--surface-accent-text)] truncate">
          {certificate.issuer}
        </span>
        <span className="label-mono text-[var(--surface-muted)] shrink-0">
          {certificate.type}
        </span>
      </div>

      <h3 className="font-['Space_Grotesk'] font-medium text-[18px] leading-snug tracking-[-0.01em] text-[var(--surface-text)] line-clamp-2 m-0">
        {certificate.title}
      </h3>
    </button>
  )
}
