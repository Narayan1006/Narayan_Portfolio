import { useEffect, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import { matchQuestion, type MatchContext } from './matcher'
import { PAGE_GREETINGS } from './answerBank'

type ChatMessage = {
  id: string
  sender: 'user' | 'buddy'
  text: string
  chips?: string[]
}

const SESSION_KEY = 'yolk_chat_history_v1'
const CONTEXT_KEY = 'yolk_chat_context_v1'

type BuddyChatProps = {
  currentPage: number
  onClose: () => void
  onNavigate: (page: number) => void
  onMoodChange: (mood: 'idle' | 'happy' | 'puzzled') => void
  scale: number
  onScaleChange: (delta: number) => void
  panelStyle?: React.CSSProperties
}

function getReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function BuddyChat({
  currentPage,
  onClose,
  onNavigate,
  onMoodChange,
  scale,
  onScaleChange,
  panelStyle,
}: BuddyChatProps) {
  const initialGreeting = PAGE_GREETINGS[currentPage] ?? PAGE_GREETINGS[1]

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[]
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {
      // ignore sessionStorage errors
    }
    return [
      {
        id: 'init-1',
        sender: 'buddy',
        text: `Hi! I’m Yolk, Narayan’s portfolio buddy. ${initialGreeting.text}`,
        chips: initialGreeting.chips,
      },
    ]
  })

  const [context, setContext] = useState<MatchContext>(() => {
    try {
      const saved = sessionStorage.getItem(CONTEXT_KEY)
      if (saved) return JSON.parse(saved) as MatchContext
    } catch {
      // ignore
    }
    return { currentPage }
  })

  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [streamingText, setStreamingText] = useState('')
  const [liveAnnouncement, setLiveAnnouncement] = useState('')

  const panelRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])

  // Persist conversation during session
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages))
    } catch {
      // ignore
    }
  }, [messages])

  useEffect(() => {
    try {
      sessionStorage.setItem(CONTEXT_KEY, JSON.stringify({ ...context, currentPage }))
    } catch {
      // ignore
    }
  }, [context, currentPage])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: getReducedMotion() ? 'auto' : 'smooth' })
  }, [messages, isTyping, streamingText])

  // Focus input on open + focus trap + Escape to close
  useEffect(() => {
    inputRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const sendQuery = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || isTyping) return

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)
    setStreamingText('')

    const result = matchQuestion(trimmed, { ...context, currentPage })
    setContext(result.nextContext)

    const reducedMotion = getReducedMotion()
    const typingDelay = reducedMotion ? 80 : 480

    const t1 = window.setTimeout(() => {
      if (result.action?.type === 'goto') {
        onNavigate(result.action.page)
      }

      onMoodChange(result.isFallback ? 'puzzled' : 'happy')

      const fullText = result.entry.answer

      if (reducedMotion) {
        setIsTyping(false)
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: 'buddy',
            text: fullText,
            chips: result.followUps,
          },
        ])
        setLiveAnnouncement(`Yolk says: ${fullText}`)
        const moodReset = window.setTimeout(() => onMoodChange('idle'), 2400)
        timersRef.current.push(moodReset)
        return
      }

      // Typewriter reveal
      let charIndex = 0
      const stepMs = Math.max(10, Math.min(20, Math.floor(900 / Math.max(1, fullText.length))))

      const tick = () => {
        charIndex += 2
        if (charIndex >= fullText.length) {
          setIsTyping(false)
          setStreamingText('')
          setMessages((prev) => [
            ...prev,
            {
              id: `b-${Date.now()}`,
              sender: 'buddy',
              text: fullText,
              chips: result.followUps,
            },
          ])
          setLiveAnnouncement(`Yolk says: ${fullText}`)
          const moodReset = window.setTimeout(() => onMoodChange('idle'), 2600)
          timersRef.current.push(moodReset)
        } else {
          setStreamingText(fullText.slice(0, charIndex))
          const nextTick = window.setTimeout(tick, stepMs)
          timersRef.current.push(nextTick)
        }
      }

      tick()
    }, typingDelay)

    timersRef.current.push(t1)
  }

  const latestBuddyChips =
    [...messages].reverse().find((m) => m.sender === 'buddy' && m.chips && m.chips.length > 0)?.chips ?? []

  return (
    <div
      ref={panelRef}
      className="yolk-panel"
      style={panelStyle}
      role="dialog"
      aria-modal="true"
      aria-label="Chat with Yolk, Narayan's portfolio buddy"
    >
      <div className="yolk-panel-header">
        <div className="yolk-panel-title">
          <span className="yolk-avatar-dot" aria-hidden="true">Y</span>
          <div>
            <strong>Yolk</strong>
            <span>Narayan’s offline guide</span>
          </div>
        </div>
        <div className="yolk-panel-actions">
          <div className="yolk-size-group" role="group" aria-label="Resize Yolk">
            <button
              type="button"
              className="yolk-size-btn"
              onClick={() => onScaleChange(-0.2)}
              disabled={scale <= 0.75}
              aria-label="Decrease Yolk size"
              title="Smaller Yolk"
            >
              −
            </button>
            <button
              type="button"
              className="yolk-size-btn"
              onClick={() => onScaleChange(0.2)}
              disabled={scale >= 1.65}
              aria-label="Increase Yolk size"
              title="Larger Yolk"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="yolk-close-btn"
            onClick={onClose}
            aria-label="Close Yolk chat"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      <div className="yolk-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`yolk-msg yolk-msg--${msg.sender}`}>
            {msg.text}
          </div>
        ))}

        {isTyping && (
          <div className="yolk-msg yolk-msg--buddy">
            {streamingText ? (
              <span>{streamingText}</span>
            ) : (
              <span className="yolk-typing" aria-label="Yolk is typing">
                <i />
                <i />
                <i />
              </span>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Screen reader live region */}
      <div className="sr-only" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
        {liveAnnouncement}
      </div>

      {!isTyping && latestBuddyChips.length > 0 && (
        <div className="yolk-chips" aria-label="Suggested follow-up questions">
          {latestBuddyChips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="yolk-chip"
              onClick={() => sendQuery(chip.replace(/^Did you mean:\s*/i, '').replace(/\?$/, ''))}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <form
        className="yolk-input-row"
        onSubmit={(e) => {
          e.preventDefault()
          sendQuery(input)
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Narayan..."
          aria-label="Ask Yolk a question about Narayan"
        />
        <button
          type="submit"
          className="yolk-send-btn"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  )
}
