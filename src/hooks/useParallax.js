import { useEffect } from 'react'
import { prefersReducedMotion } from './useReveal'

/**
 * Desktop-only subtle mouse parallax (maxOffset px, transform only).
 * Disabled on touch devices and under prefers-reduced-motion.
 */
export default function useParallax(ref, { maxOffset = 8, invert = false } = {}) {
  useEffect(() => {
    const el = ref?.current
    if (!el || prefersReducedMotion()) return
    if (typeof window === 'undefined') return

    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let rafId = null

    const dir = invert ? -1 : 1

    const update = () => {
      curX += (targetX - curX) * 0.1
      curY += (targetY - curY) * 0.1
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`

      if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
        rafId = requestAnimationFrame(update)
      } else {
        rafId = null
      }
    }

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      targetX = nx * maxOffset * dir
      targetY = ny * maxOffset * dir
      if (!rafId) {
        rafId = requestAnimationFrame(update)
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      if (rafId) cancelAnimationFrame(rafId)
      el.style.transform = ''
    }
  }, [ref, maxOffset, invert])
}
