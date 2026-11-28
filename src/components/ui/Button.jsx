export default function Button({
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] label-mono transition-[background-color,color,border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer select-none no-underline'

  const variants = {
    primary:
      'bg-[var(--surface-text)] text-[var(--surface-bg)] border border-[var(--surface-text)] hover:opacity-85',
    ghost:
      'bg-transparent text-[var(--surface-text)] border border-[var(--surface-hairline)] hover:border-[var(--accent)] hover:text-[var(--surface-accent-text)]',
  }

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
