import { useState, useEffect, useRef } from 'react'
import { prefersReducedMotion } from './useReveal'

/**
 * Counts up from 0 to targetValue once when mounted or scrolled into view.
 * Guarantees exact final value and respects prefers-reduced-motion.
 */
export default function useCountUp(
  targetValue,
  { duration = 1200, decimals = 0, scroll = false } = {}
) {
  const numTarget = Number(targetValue)
  const isReduced = prefersReducedMotion()
  const [displayValue, setDisplayValue] = useState(() =>
    isReduced || Number.isNaN(numTarget) ? targetValue : (0).toFixed(decimals)
  )
  const triggerRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (isReduced || Number.isNaN(numTarget)) {
      setDisplayValue(
        decimals > 0 ? numTarget.toFixed(decimals) : String(targetValue)
      )
      return
    }

    let rafId = null
    let observer = null

    const startAnimation = () => {
      if (startedRef.current) return
      startedRef.current = true
      const startTime = performance.now()

      const tick = (now) => {
        const elapsed = now - startTime
        const t = Math.min(1, elapsed / duration)
        // cubic-bezier(0.22, 1, 0.36, 1)-like ease-out
        const eased = 1 - Math.pow(1 - t, 3)
        const current = numTarget * eased

        if (t < 1) {
          setDisplayValue(
            decimals > 0 ? current.toFixed(decimals) : String(Math.round(current))
          )
          rafId = requestAnimationFrame(tick)
        } else {
          setDisplayValue(
            decimals > 0 ? numTarget.toFixed(decimals) : String(targetValue)
          )
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    if (!scroll) {
      startAnimation()
    } else if (triggerRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation()
            observer.disconnect()
          }
        },
        { threshold: 0.2 }
      )
      observer.observe(triggerRef.current)
    } else {
      startAnimation()
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [targetValue, numTarget, duration, decimals, scroll, isReduced])

  return { value: displayValue, ref: triggerRef }
}
