import { useMemo } from 'react'
import {
  CONSTELLATION_GRAPH,
  MAX_EDGE_LENGTH,
  resolveChapterBlend,
} from './constellationData'

const ACCENT = '#E8A33D'
const LIGHT_NODE = '#14130F'
const LIGHT_MUTED = '#6B665C'
const DARK_NODE = '#F2EFE8'
const DARK_MUTED = '#9A968C'

/**
 * Deterministic 2D SVG projection of the exact same seeded graph used in WebGL.
 * Used on mobile (<768px) and as a lightweight Recruiter accent.
 */
export default function ConstellationSvg({
  chapter = 8,
  progress = null,
  theme = 'light',
  activeProjectIndex = 0,
  className = '',
  viewBox = '-4.2 -2.8 8.4 5.6',
}) {
  const { nodes, edges, layouts } = CONSTELLATION_GRAPH
  const isDark = theme === 'dark'
  const baseStroke = isDark ? DARK_NODE : LIGHT_NODE
  const mutedFill = isDark ? DARK_MUTED : LIGHT_MUTED

  const { projectedNodes, projectedEdges, activeCh } = useMemo(() => {
    const { fromChapter, toChapter, alpha } = resolveChapterBlend(chapter, progress)
    const fromL = layouts[fromChapter]
    const toL = layouts[toChapter]
    const active = alpha > 0.5 ? toChapter : fromChapter

    const camZ = 7.2
    const pNodes = nodes.map((node, i) => {
      const a = fromL[i]
      const b = toL[i]
      const x = a.pos[0] + (b.pos[0] - a.pos[0]) * alpha
      const y = a.pos[1] + (b.pos[1] - a.pos[1]) * alpha
      const z = a.pos[2] + (b.pos[2] - a.pos[2]) * alpha
      const scale = a.scale + (b.scale - a.scale) * alpha
      const emphasis = a.emphasis + (b.emphasis - a.emphasis) * alpha

      // Perspective projection matching Three.js camera at z=7.2 (y inverted for SVG)
      const persp = camZ / Math.max(1.5, camZ - z)
      return {
        id: node.id,
        type: node.type,
        accent: node.accent,
        projectIndex: node.projectIndex,
        sx: x * persp,
        sy: -y * persp,
        r: Math.max(0.015, scale * node.baseSize * 1.15 * persp),
        scale,
        emphasis,
      }
    })

    const pEdges = []
    for (let e = 0; e < edges.length; e++) {
      const { a, b, kind } = edges[e]
      const na = pNodes[a]
      const nb = pNodes[b]
      if (na.scale < 0.03 || nb.scale < 0.03) continue
      pEdges.push({
        key: `${a}-${b}`,
        x1: na.sx,
        y1: na.sy,
        x2: nb.sx,
        y2: nb.sy,
        kind,
        aNode: na,
        bNode: nb,
      })
    }

    return { projectedNodes: pNodes, projectedEdges: pEdges, activeCh: active }
  }, [chapter, progress, nodes, edges, layouts])

  const edgeOpacity = activeCh === 8 ? 0.14 : activeCh === 6 ? 0.12 : isDark ? 0.26 : 0.3
  const showPicture = activeCh === 8

  return (
    <svg
      viewBox={viewBox}
      className={`w-full h-full select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {showPicture && (
        <image
          href="/hero-developer.webp"
          x="-2.1"
          y="-2.1"
          width="4.2"
          height="4.2"
          preserveAspectRatio="xMidYMid meet"
        />
      )}
      <g>
        {projectedEdges.map((edge) => {
          const isFocused =
            activeCh === 5 &&
            edge.kind === 'project' &&
            (edge.aNode.projectIndex === activeProjectIndex ||
              edge.bNode.projectIndex === activeProjectIndex)

          const dx = edge.x1 - edge.x2
          const dy = edge.y1 - edge.y2
          const len = Math.sqrt(dx * dx + dy * dy)
          const lengthScale = Math.max(0.25, 1 - len / (MAX_EDGE_LENGTH * 1.4))

          return (
            <line
              key={edge.key}
              x1={edge.x1}
              y1={edge.y1}
              x2={edge.x2}
              y2={edge.y2}
              stroke={isFocused ? ACCENT : baseStroke}
              strokeOpacity={(isFocused ? 0.55 : edgeOpacity) * lengthScale}
              strokeWidth={isFocused ? 0.018 : 0.011}
              strokeDasharray={edge.kind === 'exploring' ? '0.06 0.06' : undefined}
            />
          )
        })}
      </g>

      <g>
        {projectedNodes.map((n) => {
          if (n.scale < 0.03) return null
          const isFocusedProject =
            activeCh === 5 &&
            n.type === 'project' &&
            n.projectIndex === activeProjectIndex
          const isAccent =
            isFocusedProject ||
            (activeCh !== 5 && n.accent) ||
            (activeCh === 1 && n.id === 'core-0')

          return (
            <circle
              key={n.id}
              cx={n.sx}
              cy={n.sy}
              r={isFocusedProject ? n.r * 1.4 : n.r}
              fill={isAccent ? ACCENT : n.emphasis > 0.6 ? baseStroke : mutedFill}
              fillOpacity={activeCh === 6 ? 0.45 : Math.max(0.45, Math.min(1, n.emphasis + 0.35))}
              stroke={n.type === 'exploring' && activeCh === 7 ? baseStroke : 'none'}
              strokeWidth={n.type === 'exploring' && activeCh === 7 ? 0.012 : 0}
              strokeDasharray={n.type === 'exploring' && activeCh === 7 ? '0.03 0.03' : undefined}
            />
          )
        })}
      </g>
    </svg>
  )
}
