import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Reusable GSAP reveal hook (transform + opacity only).
 * Never hides elements in CSS by default; animates from hidden state via JS
 * after document.fonts.ready and runs once.
 */
export default function useReveal(
  containerRef,
  {
    selector = null,
    y = 14,
    yPercent = null,
    duration = 0.65,
    delay = 0,
    stagger = 0.08,
    scroll = false,
    start = 'top 78%',
    waitForFonts = true,
  } = {}
) {
  useEffect(() => {
    const el = containerRef?.current
    if (!el || prefersReducedMotion()) return

    let ctx
    let cancelled = false

    const run = () => {
      if (cancelled) return
      ctx = gsap.context(() => {
        const targets = selector ? el.querySelectorAll(selector) : el
        if (!targets || (targets.length !== undefined && targets.length === 0)) {
          return
        }

        const fromVars = {
          opacity: yPercent != null ? 1 : 0,
          ...(yPercent != null ? { yPercent } : { y }),
        }

        const toVars = {
          opacity: 1,
          ...(yPercent != null ? { yPercent: 0 } : { y: 0 }),
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          ...(scroll
            ? {
                scrollTrigger: {
                  trigger: el,
                  start,
                  once: true,
                },
              }
            : {}),
        }

        gsap.fromTo(targets, fromVars, toVars)
      }, el)
    }

    if (waitForFonts && document.fonts?.ready) {
      document.fonts.ready.then(run)
    } else {
      run()
    }

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [containerRef, selector, y, yPercent, duration, delay, stagger, scroll, start, waitForFonts])
}
