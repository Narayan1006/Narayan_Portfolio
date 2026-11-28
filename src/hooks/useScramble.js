import { useState, useEffect, useRef } from 'react'
import { prefersReducedMotion } from './useReveal'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·'

/**
 * Subtle character-scramble decode over ~500ms, once.
 * Resolves to the exact finalText and respects prefers-reduced-motion.
 */
export default function useScramble(
  finalText,
  { duration = 500, delay = 0, scroll = false } = {}
) {
  const isReduced = prefersReducedMotion()
  const [text, setText] = useState(finalText)
  const triggerRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (isReduced || !finalText) {
      setText(finalText)
      return
    }

    let rafId = null
    let timerId = null
    let observer = null

    const startScramble = () => {
      if (startedRef.current) return
      startedRef.current = true

      timerId = setTimeout(() => {
        const startTime = performance.now()
        const len = finalText.length

        const tick = (now) => {
          const progress = Math.min(1, (now - startTime) / duration)
          const settledCount = Math.floor(progress * len)

          if (progress >= 1) {
            setText(finalText)
            return
          }

          let out = ''
          for (let i = 0; i < len; i++) {
            const ch = finalText[i]
            if (i < settledCount || ch === ' ' || ch === '·' || ch === '/') {
              out += ch
            } else {
              const glyphIdx = Math.floor((i * 7 + (now / 32)) % GLYPHS.length)
              out += GLYPHS[glyphIdx]
            }
          }
          setText(out)
          rafId = requestAnimationFrame(tick)
        }

        rafId = requestAnimationFrame(tick)
      }, delay)
    }

    if (!scroll) {
      startScramble()
    } else if (triggerRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startScramble()
            observer.disconnect()
          }
        },
        { threshold: 0.2 }
      )
      observer.observe(triggerRef.current)
    } else {
      startScramble()
    }

    return () => {
      if (timerId) clearTimeout(timerId)
      if (rafId) cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [finalText, duration, delay, scroll, isReduced])

  return { text, ref: triggerRef }
}
