export default function Nav({
  left,
  center,
  right,
  fixed = false,
  className = '',
  children,
}) {
  return (
    <header
      className={`${
        fixed ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-40 w-full bg-[var(--surface-bg)] border-b border-[var(--surface-hairline)] ${className}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {children ? (
          children
        ) : (
          <>
            <div className="flex items-center gap-4 min-w-0">{left}</div>
            {center && (
              <div className="hidden md:flex items-center gap-6">{center}</div>
            )}
            <div className="flex items-center gap-3 shrink-0">{right}</div>
          </>
        )}
      </div>
    </header>
  )
}
