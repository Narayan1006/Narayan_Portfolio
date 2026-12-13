import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './buddy.css'

const BuddyChat = lazy(() => import('./BuddyChat'))

const GREETING_BY_PAGE: Record<number, string> = {
  1: 'Want the quick story behind Narayan’s 343 DSA solves?',
  2: 'Want the story behind any of these six systems?',
  3: 'OneOff enforces one owner per component drop—even under concurrent holds!',
  4: 'VeriHire AI checks GitHub proof before giving a verdict!',
  5: 'Ask me about Narayan’s internship or tech stack.',
  6: 'Ready to say hello? I can grab his email or resume.',
}

const POS_KEY = 'yolk_pos_v1'
const SCALE_KEY = 'yolk_scale_v1'

type PetPos = { x: number; y: number } | null

type BuddyPetProps = {
  currentPage: number
  onNavigate: (page: number) => void
}

function clampPos(x: number, y: number, size: number): { x: number; y: number } {
  const maxX = Math.max(8, window.innerWidth - size - 8)
  const maxY = Math.max(8, window.innerHeight - size - 8)
  return {
    x: Math.min(maxX, Math.max(8, x)),
    y: Math.min(maxY, Math.max(8, y)),
  }
}

export default function BuddyPet({ currentPage, onNavigate }: BuddyPetProps) {
  const [open, setOpen] = useState(false)
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false)
  const [isHopping, setIsHopping] = useState(false)
  const [mood, setMood] = useState<'idle' | 'happy' | 'puzzled'>('idle')
  const [bubbleText, setBubbleText] = useState<string | null>(null)
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })

  const [pos, setPos] = useState<PetPos>(() => {
    try {
      const saved = sessionStorage.getItem(POS_KEY)
      if (saved) return JSON.parse(saved) as { x: number; y: number }
    } catch {
      // ignore
    }
    return null
  })

  const [scale, setScale] = useState<number>(() => {
    try {
      const saved = sessionStorage.getItem(SCALE_KEY)
      if (saved) {
        const parsed = Number(saved)
        if (!Number.isNaN(parsed) && parsed >= 0.7 && parsed <= 1.7) return parsed
      }
    } catch {
      // ignore
    }
    return 1
  })

  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
    moved: boolean
  } | null>(null)

  const petBtnRef = useRef<HTMLButtonElement>(null)
  const prevPageRef = useRef(currentPage)

  useEffect(() => {
    try {
      if (pos) sessionStorage.setItem(POS_KEY, JSON.stringify(pos))
    } catch {
      // ignore
    }
  }, [pos])

  useEffect(() => {
    try {
      sessionStorage.setItem(SCALE_KEY, String(scale))
    } catch {
      // ignore
    }
  }, [scale])

  // Re-clamp dragged position on window resize
  useEffect(() => {
    if (!pos) return
    const onResize = () => {
      const size = 74 * scale
      setPos((prev) => (prev ? clampPos(prev.x, prev.y, size) : prev))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pos, scale])

  // Hop on page change + show once-per-session page greeting
  useEffect(() => {
    if (prevPageRef.current !== currentPage) {
      prevPageRef.current = currentPage
      setIsHopping(true)
      const hopTimer = window.setTimeout(() => setIsHopping(false), 540)

      if (currentPage > 0 && !open) {
        const seenKey = `yolk_greeted_page_${currentPage}`
        try {
          if (!sessionStorage.getItem(seenKey)) {
            sessionStorage.setItem(seenKey, '1')
            const msg = GREETING_BY_PAGE[currentPage]
            if (msg) {
              setBubbleText(msg)
              const hideTimer = window.setTimeout(() => setBubbleText(null), 5200)
              return () => {
                window.clearTimeout(hopTimer)
                window.clearTimeout(hideTimer)
              }
            }
          }
        } catch {
          // ignore sessionStorage errors
        }
      }

      return () => window.clearTimeout(hopTimer)
    }
  }, [currentPage, open])

  // Track cursor gently with pupils
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const onMouseMove = (e: MouseEvent) => {
      if (!petBtnRef.current) return
      const rect = petBtnRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy) || 1
      const maxShift = 2.4
      setEyeOffset({
        x: (dx / dist) * Math.min(maxShift, dist / 60),
        y: (dy / dist) * Math.min(maxShift, dist / 60),
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  const handleToggle = () => {
    setHasOpenedOnce(true)
    setBubbleText(null)
    setOpen((prev) => {
      const next = !prev
      if (!next) {
        window.setTimeout(() => petBtnRef.current?.focus(), 20)
      }
      return next
    })
  }

  const handleScaleChange = (delta: number) => {
    setScale((prev) => {
      const next = Math.round(Math.min(1.7, Math.max(0.7, prev + delta)) * 100) / 100
      if (pos) {
        setPos((p) => (p ? clampPos(p.x, p.y, 74 * next) : p))
      }
      return next
    })
  }

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== e.pointerId) return
    const dx = e.clientX - drag.startX
    const dy = e.clientY - drag.startY
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true
      setIsDragging(true)
      setBubbleText(null)
    }
    if (drag.moved) {
      const size = petBtnRef.current?.offsetWidth || 74 * scale
      setPos(clampPos(drag.originX + dx, drag.originY + dy, size))
    }
  }

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== e.pointerId) return
    dragRef.current = null
    setIsDragging(false)
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
    if (!drag.moved) {
      handleToggle()
    }
  }

  // Compute smart chat/bubble alignment when dragged freely
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 620
  const nearTop = pos ? pos.y < window.innerHeight * 0.48 : false
  const nearLeft = pos ? pos.x < window.innerWidth * 0.45 : false

  const rootStyle: React.CSSProperties = {
    '--yolk-scale': scale,
    ...(pos
      ? {
          left: `${pos.x}px`,
          top: `${pos.y}px`,
        }
      : {}),
  } as React.CSSProperties

  const panelStyle: React.CSSProperties | undefined =
    pos && !isMobile
      ? {
          position: 'fixed',
          left: nearLeft ? `${Math.max(14, pos.x)}px` : 'auto',
          right: nearLeft ? 'auto' : `${Math.max(14, window.innerWidth - pos.x - 74 * scale)}px`,
          top: nearTop ? `${Math.min(window.innerHeight - 480, pos.y + 74 * scale + 12)}px` : 'auto',
          bottom: nearTop ? 'auto' : `${Math.max(14, window.innerHeight - pos.y + 12)}px`,
          margin: 0,
        }
      : undefined

  const bubbleStyle: React.CSSProperties | undefined = pos
    ? {
        position: 'fixed',
        left: nearLeft ? `${Math.max(12, pos.x)}px` : 'auto',
        right: nearLeft ? 'auto' : `${Math.max(12, window.innerWidth - pos.x - 74 * scale)}px`,
        top: nearTop ? `${pos.y + 74 * scale + 10}px` : 'auto',
        bottom: nearTop ? 'auto' : `${window.innerHeight - pos.y + 10}px`,
        margin: 0,
      }
    : undefined

  return (
    <div
      className={`yolk-root ${currentPage === 0 ? 'yolk-root--cover' : ''} ${pos ? 'yolk-root--free' : ''}`}
      style={rootStyle}
    >
      {hasOpenedOnce && open && (
        <Suspense fallback={null}>
          <BuddyChat
            currentPage={currentPage}
            onClose={() => {
              setOpen(false)
              window.setTimeout(() => petBtnRef.current?.focus(), 20)
            }}
            onNavigate={onNavigate}
            onMoodChange={setMood}
            scale={scale}
            onScaleChange={handleScaleChange}
            panelStyle={panelStyle}
          />
        </Suspense>
      )}

      {!open && bubbleText && (
        <div
          className="yolk-bubble"
          style={bubbleStyle}
          role="status"
          onClick={handleToggle}
        >
          {bubbleText}
        </div>
      )}

      <button
        ref={petBtnRef}
        type="button"
        className={`yolk-pet-btn ${isHopping ? 'is-hopping' : ''} ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleToggle()
          }
        }}
        aria-expanded={open}
        aria-label={open ? 'Close Yolk chat' : 'Ask Yolk about Narayan (drag to move)'}
        title="Click to chat · Drag to move Yolk"
      >
        <svg className="yolk-pet-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          {/* Soft shadow */}
          <ellipse cx="32" cy="57" rx="18" ry="4" fill="#1C1A14" fillOpacity="0.12" />

          {/* Main butter-yellow blob body */}
          <path
            d="M12 36C12 20 20 11 32 11C44 11 52 20 52 36C52 48 44 54 32 54C20 54 12 48 12 36Z"
            fill="#FFD84D"
            stroke="#F2B705"
            strokeWidth="2"
          />

          {/* Subtle warm highlight */}
          <path
            d="M20 22C22 17 26 15 31 15"
            stroke="#FFF1B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Rosy cheeks */}
          <ellipse cx="20" cy="36" rx="3.2" ry="2" fill="#F2B705" fillOpacity="0.5" />
          <ellipse cx="44" cy="36" rx="3.2" ry="2" fill="#F2B705" fillOpacity="0.5" />

          {/* Eyes */}
          {mood === 'happy' ? (
            <>
              <path d="M21 31C22.5 28.5 25.5 28.5 27 31" stroke="#1C1A14" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M37 31C38.5 28.5 41.5 28.5 43 31" stroke="#1C1A14" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <g className="yolk-eye-lid">
                <circle
                  cx={24 + eyeOffset.x}
                  cy={31 + eyeOffset.y}
                  r="2.8"
                  fill="#1C1A14"
                />
                <circle
                  cx={24.8 + eyeOffset.x * 0.7}
                  cy={30.1 + eyeOffset.y * 0.7}
                  r="0.9"
                  fill="#FFFDF6"
                />
              </g>
              <g className="yolk-eye-lid">
                <circle
                  cx={40 + eyeOffset.x}
                  cy={31 + eyeOffset.y}
                  r="2.8"
                  fill="#1C1A14"
                />
                <circle
                  cx={40.8 + eyeOffset.x * 0.7}
                  cy={30.1 + eyeOffset.y * 0.7}
                  r="0.9"
                  fill="#FFFDF6"
                />
              </g>
            </>
          )}

          {/* Puzzled eyebrow & mouth vs happy/idle mouth */}
          {mood === 'puzzled' ? (
            <>
              <path d="M37 25L43 23.5" stroke="#1C1A14" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M28 38.5Q30 37 32 38.5T36 38.5" stroke="#1C1A14" strokeWidth="2" strokeLinecap="round" fill="none" />
              <text x="49" y="16" className="yolk-question-mark">?</text>
            </>
          ) : mood === 'happy' ? (
            <path d="M27 37.5C29 41 35 41 37 37.5" stroke="#1C1A14" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <path d="M28.5 37.5C30.5 39.5 33.5 39.5 35.5 37.5" stroke="#1C1A14" strokeWidth="2.1" strokeLinecap="round" />
          )}
        </svg>
      </button>
    </div>
  )
}
