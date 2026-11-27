import { useState, useCallback } from 'react'
import Constellation from '../components/constellation/Constellation'
import ConstellationSvg from '../components/constellation/ConstellationSvg'
import { CHAPTER_PROGRESS_STOPS } from '../components/constellation/constellationData'

const CHAPTER_NAMES = [
  '1 · Hello',
  '2 · Identity',
  '3 · Journey',
  '4 · Domains',
  '5 · Projects',
  '6 · Certificates',
  '7 · Exploring',
  '8 · End',
]

export default function DevConstellationPage() {
  const [chapter, setChapter] = useState(1)
  const [progress, setProgress] = useState(0)
  const [useProgressMode, setUseProgressMode] = useState(false)
  const [theme, setTheme] = useState('light')
  const [showSvg, setShowSvg] = useState(false)
  const [stats, setStats] = useState({ nodes: 0, edges: 0, drawCalls: 0, fps: 0 })

  const handleStats = useCallback((nextStats) => {
    setStats(nextStats)
  }, [])

  const handleSelectChapter = (ch) => {
    setUseProgressMode(false)
    setChapter(ch)
    setProgress(CHAPTER_PROGRESS_STOPS[ch - 1] ?? 0)
  }

  const handleProgressChange = (val) => {
    const p = parseFloat(val)
    setUseProgressMode(true)
    setProgress(p)
  }

  const isDark = theme === 'dark'

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden transition-colors duration-300 ${
        isDark ? 'theme-dark bg-[#040404] text-[#F2EFE8]' : 'theme-light bg-[#EBE7DF] text-[#14130F]'
      }`}
    >
      {/* Full-screen Constellation */}
      <div className="absolute inset-0">
        {showSvg ? (
          <ConstellationSvg
            chapter={useProgressMode ? undefined : chapter}
            progress={useProgressMode ? progress : null}
            theme={theme}
            activeProjectIndex={0}
          />
        ) : (
          <Constellation
            chapter={useProgressMode ? undefined : chapter}
            progress={useProgressMode ? progress : null}
            theme={theme}
            activeProjectIndex={0}
            onStats={handleStats}
          />
        )}
      </div>

      {/* Dev Control Panel */}
      <aside
        className={`fixed top-4 left-4 z-50 w-72 p-4 rounded-[4px] border ${
          isDark
            ? 'bg-[#040404] border-[rgba(242,239,232,0.14)]'
            : 'bg-[#EBE7DF] border-[rgba(20,19,15,0.14)]'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="label-mono text-[var(--surface-accent-text)]">
            Constellation Dev
          </span>
          <span className="label-mono text-[var(--surface-text)]">
            {stats.fps} FPS
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2 pb-3 mb-3 border-b border-[var(--surface-hairline)] label-mono text-[11px] text-[var(--surface-muted)]">
          <div>N: {stats.nodes}</div>
          <div>E: {stats.edges}</div>
          <div>DC: {stats.drawCalls}</div>
        </div>

        {/* Chapter selector */}
        <div className="mb-3">
          <div className="label-mono text-[11px] text-[var(--surface-muted)] mb-1.5">
            Chapter (1–8)
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {CHAPTER_NAMES.map((label, idx) => {
              const ch = idx + 1
              const active = !useProgressMode && chapter === ch
              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => handleSelectChapter(ch)}
                  className={`px-2 py-1.5 rounded-[4px] border text-left label-mono text-[11px] cursor-pointer transition-colors ${
                    active
                      ? 'border-[var(--accent)] text-[var(--surface-accent-text)]'
                      : 'border-[var(--surface-hairline)] text-[var(--surface-muted)] hover:text-[var(--surface-text)]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Progress slider */}
        <div className="mb-3">
          <div className="flex justify-between label-mono text-[11px] text-[var(--surface-muted)] mb-1">
            <span>Progress</span>
            <span>{progress.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={progress}
            onChange={(e) => handleProgressChange(e.target.value)}
            className="w-full accent-[#E8A33D] cursor-pointer"
          />
        </div>

        {/* Toggles */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="flex-1 py-1.5 px-2 rounded-[4px] border border-[var(--surface-hairline)] label-mono text-[11px] cursor-pointer hover:border-[var(--accent)]"
          >
            {isDark ? 'Light BG' : 'Dark BG'}
          </button>
          <button
            type="button"
            onClick={() => setShowSvg((s) => !s)}
            className="flex-1 py-1.5 px-2 rounded-[4px] border border-[var(--surface-hairline)] label-mono text-[11px] cursor-pointer hover:border-[var(--accent)]"
          >
            {showSvg ? 'WebGL' : 'SVG'}
          </button>
        </div>
      </aside>
    </div>
  )
}
