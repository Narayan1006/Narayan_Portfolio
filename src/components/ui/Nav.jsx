export default function Nav({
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
      {children}
    </header>
  )
}
