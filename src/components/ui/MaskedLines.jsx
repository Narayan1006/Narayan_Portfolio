import { useRef } from 'react'
import useReveal from '../../hooks/useReveal'

/**
 * Masked line-by-line heading reveal.
 * Keeps full accessible text on the heading via aria-label while animating
 * inner aria-hidden line spans so screen readers and ATS parsers read normally.
 */
export default function MaskedLines({
  as: Tag = 'h2',
  text,
  lines,
  className = '',
  scroll = false,
  delay = 0,
}) {
  const containerRef = useRef(null)
  const lineList = lines || (text ? [text] : [])

  useReveal(containerRef, {
    selector: '.masked-line',
    yPercent: 105,
    duration: 0.7,
    stagger: 0.08,
    delay,
    scroll,
    start: 'top 75%',
  })

  return (
    <Tag ref={containerRef} aria-label={text || lineList.join(' ')} className={className}>
      {lineList.map((line, i) => (
        <span key={i} className="block overflow-hidden" aria-hidden="true">
          <span className="masked-line block">{line}</span>
        </span>
      ))}
    </Tag>
  )
}
