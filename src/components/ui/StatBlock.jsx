import useCountUp from '../../hooks/useCountUp'

export default function StatBlock({
  value,
  caption,
  accent = false,
  countUp = true,
  className = '',
}) {
  const str = String(value ?? '')
  const match = countUp ? str.match(/^(\d+(?:\.\d+)?)(.*)$/) : null
  const num = match ? parseFloat(match[1]) : 0
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0
  const suffix = match ? match[2] : ''

  const { value: counted, ref } = useCountUp(num, {
    duration: 1100,
    decimals,
    scroll: true,
  })

  return (
    <div
      ref={ref}
      className={`p-5 rounded-[4px] border border-[var(--surface-hairline)] ${className}`}
    >
      <div
        aria-label={str}
        className={`font-['Space_Grotesk'] font-semibold text-[40px] sm:text-[48px] leading-none tracking-[-0.02em] tabular-nums ${
          accent ? 'text-[var(--surface-accent-text)]' : 'text-[var(--surface-text)]'
        }`}
      >
        <span aria-hidden="true">
          {match ? `${counted}${suffix}` : str}
        </span>
      </div>
      <div className="label-mono text-[var(--surface-muted)] mt-2">
        {caption}
      </div>
    </div>
  )
}
