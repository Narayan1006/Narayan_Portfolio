import { useRef, useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Object3D,
  Color,
  IcosahedronGeometry,
  MeshBasicMaterial,
  BufferGeometry,
  BufferAttribute,
  LineBasicMaterial,
} from 'three'
import {
  CONSTELLATION_GRAPH,
  MAX_EDGE_LENGTH,
  resolveChapterBlend,
} from './constellationData'

const ACCENT_HEX = '#E8A33D'
const LIGHT_BG_HEX = '#EBE7DF'
const LIGHT_NODE_HEX = '#14130F'
const LIGHT_MUTED_HEX = '#6B665C'
const DARK_BG_HEX = '#040404'
const DARK_NODE_HEX = '#F2EFE8'
const DARK_MUTED_HEX = '#9A968C'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function ConstellationScene({
  chapter,
  progress,
  theme,
  activeProjectIndex,
  reducedMotion,
  autoRotate,
  offsetX = 0,
  onStats,
}) {
  const { nodes, edges, layouts } = CONSTELLATION_GRAPH
  const nodeCount = nodes.length
  const edgeCount = edges.length

  const meshRef = useRef()
  const linesRef = useRef()
  const groupRef = useRef()
  const { gl, invalidate } = useThree()

  // Keep latest props in refs so useFrame never triggers React re-renders
  const stateRef = useRef({ chapter, progress, theme, activeProjectIndex, reducedMotion, autoRotate, offsetX })
  stateRef.current = { chapter, progress, theme, activeProjectIndex, reducedMotion, autoRotate, offsetX }

  // Reusable math objects (zero allocations in useFrame)
  const dummy = useMemo(() => new Object3D(), [])
  const tmpColor = useMemo(() => new Color(), [])
  const accentColor = useMemo(() => new Color(ACCENT_HEX), [])
  const bgColor = useMemo(() => new Color(), [])
  const baseColor = useMemo(() => new Color(), [])
  const mutedColor = useMemo(() => new Color(), [])
  const edgeTmpColor = useMemo(() => new Color(), [])

  // Pre-allocated typed arrays for current interpolated node positions & scales
  const curPos = useMemo(() => new Float32Array(nodeCount * 3), [nodeCount])
  const curScale = useMemo(() => new Float32Array(nodeCount), [nodeCount])
  const linePositions = useMemo(() => new Float32Array(edgeCount * 6), [edgeCount])
  const lineColors = useMemo(() => new Float32Array(edgeCount * 6), [edgeCount])

  const sphereGeo = useMemo(() => new IcosahedronGeometry(1, 1), [])
  const sphereMat = useMemo(
    () =>
      new MeshBasicMaterial({
        toneMapped: false,
      }),
    []
  )

  const lineGeo = useMemo(() => {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(linePositions, 3))
    geo.setAttribute('color', new BufferAttribute(lineColors, 3))
    return geo
  }, [linePositions, lineColors])

  const lineMat = useMemo(
    () =>
      new LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        toneMapped: false,
      }),
    []
  )

  // FPS sampling ref
  const fpsRef = useRef({ frames: 0, lastTime: performance.now() })

  // Initialize positions on mount
  useEffect(() => {
    const { fromChapter, toChapter, alpha } = resolveChapterBlend(chapter, progress)
    const fromL = layouts[fromChapter]
    const toL = layouts[toChapter]
    for (let i = 0; i < nodeCount; i++) {
      const a = fromL[i]
      const b = toL[i]
      curPos[i * 3] = a.pos[0] + (b.pos[0] - a.pos[0]) * alpha
      curPos[i * 3 + 1] = a.pos[1] + (b.pos[1] - a.pos[1]) * alpha
      curPos[i * 3 + 2] = a.pos[2] + (b.pos[2] - a.pos[2]) * alpha
      curScale[i] = a.scale + (b.scale - a.scale) * alpha
    }
    invalidate()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Dispose geometries and materials on unmount (e.g., resizing below 768px)
  useEffect(() => {
    return () => {
      sphereGeo.dispose()
      sphereMat.dispose()
      lineGeo.dispose()
      lineMat.dispose()
    }
  }, [sphereGeo, sphereMat, lineGeo, lineMat])

  // Trigger demand-render when props change in reduced-motion mode
  useEffect(() => {
    if (reducedMotion) {
      invalidate()
    }
  }, [chapter, progress, theme, activeProjectIndex, offsetX, reducedMotion, invalidate])

  useFrame((state, delta) => {
    if (!meshRef.current || !linesRef.current || !groupRef.current) return

    const {
      chapter: ch,
      progress: prog,
      theme: th,
      activeProjectIndex: projIdx,
      reducedMotion: isReduced,
      autoRotate: rotate,
      offsetX: targetOffsetX,
    } = stateRef.current

    const { fromChapter, toChapter, alpha } = resolveChapterBlend(ch, prog)
    const fromL = layouts[fromChapter]
    const toL = layouts[toChapter]
    const activeCh = alpha > 0.5 ? toChapter : fromChapter

    const isDark = th === 'dark'
    bgColor.set(isDark ? DARK_BG_HEX : LIGHT_BG_HEX)
    baseColor.set(isDark ? DARK_NODE_HEX : LIGHT_NODE_HEX)
    mutedColor.set(isDark ? DARK_MUTED_HEX : LIGHT_MUTED_HEX)

    const elapsed = state.clock.getElapsedTime()
    const lerpFactor = isReduced ? 1 : Math.min(1, delta * 6.5)

    // Horizontal group offset (allows full-width canvas to shift smoothly from right half to full screen)
    groupRef.current.position.x += (targetOffsetX - groupRef.current.position.x) * lerpFactor

    // Slow, calm rotation (disabled under reduced motion)
    if (!isReduced && rotate) {
      groupRef.current.rotation.y = Math.sin(elapsed * 0.08) * 0.16 + elapsed * 0.025
      groupRef.current.rotation.x = Math.cos(elapsed * 0.06) * 0.05
    } else if (isReduced) {
      groupRef.current.rotation.set(0, 0, 0)
    }

    // Update node transforms & instance colors
    for (let i = 0; i < nodeCount; i++) {
      const a = fromL[i]
      const b = toL[i]
      const tx = a.pos[0] + (b.pos[0] - a.pos[0]) * alpha
      const ty = a.pos[1] + (b.pos[1] - a.pos[1]) * alpha
      const tz = a.pos[2] + (b.pos[2] - a.pos[2]) * alpha
      const ts = a.scale + (b.scale - a.scale) * alpha
      const emph = a.emphasis + (b.emphasis - a.emphasis) * alpha

      const i3 = i * 3
      curPos[i3] += (tx - curPos[i3]) * lerpFactor
      curPos[i3 + 1] += (ty - curPos[i3 + 1]) * lerpFactor
      curPos[i3 + 2] += (tz - curPos[i3 + 2]) * lerpFactor
      curScale[i] += (ts - curScale[i]) * lerpFactor

      const drift = isReduced ? 0 : Math.sin(elapsed * 0.45 + nodes[i].phase) * 0.014
      const s = Math.max(0.0001, curScale[i] * nodes[i].baseSize)

      dummy.position.set(curPos[i3], curPos[i3 + 1] + drift, curPos[i3 + 2])
      dummy.scale.setScalar(curScale[i] < 0.01 ? 0.0001 : s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)

      // Determine node color: highlight active project in Ch 5, or accent core/hub nodes
      const isFocusedProject =
        activeCh === 5 &&
        nodes[i].type === 'project' &&
        typeof projIdx === 'number' &&
        nodes[i].projectIndex === projIdx

      const isAccentNode =
        isFocusedProject ||
        (activeCh !== 5 && nodes[i].accent) ||
        (activeCh === 1 && i === 0)

      if (isFocusedProject) {
        dummy.scale.setScalar(s * 1.45)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
        tmpColor.copy(accentColor)
      } else if (isAccentNode) {
        tmpColor.copy(accentColor)
      } else {
        tmpColor.copy(mutedColor).lerp(baseColor, Math.min(1, emph))
      }
      meshRef.current.setColorAt(i, tmpColor)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }

    // Update hairline edges
    const posAttr = lineGeo.attributes.position
    const colAttr = lineGeo.attributes.color
    lineMat.opacity = activeCh === 6 ? 0.16 : isDark ? 0.28 : 0.34

    for (let e = 0; e < edgeCount; e++) {
      const { a, b, kind } = edges[e]
      const sa = curScale[a]
      const sb = curScale[b]
      const e6 = e * 6

      const isSilhouetteEdge = kind === 'silhouette'
      const hideForChapter = activeCh === 8 ? !isSilhouetteEdge : isSilhouetteEdge

      if (hideForChapter || sa < 0.03 || sb < 0.03) {
        // Collapse hidden edge to origin so it renders nothing
        linePositions[e6] = 0
        linePositions[e6 + 1] = 0
        linePositions[e6 + 2] = 0
        linePositions[e6 + 3] = 0
        linePositions[e6 + 4] = 0
        linePositions[e6 + 5] = 0
        continue
      }

      const a3 = a * 3
      const b3 = b * 3
      const driftA = isReduced ? 0 : Math.sin(elapsed * 0.45 + nodes[a].phase) * 0.014
      const driftB = isReduced ? 0 : Math.sin(elapsed * 0.45 + nodes[b].phase) * 0.014

      linePositions[e6] = curPos[a3]
      linePositions[e6 + 1] = curPos[a3 + 1] + driftA
      linePositions[e6 + 2] = curPos[a3 + 2]
      linePositions[e6 + 3] = curPos[b3]
      linePositions[e6 + 4] = curPos[b3 + 1] + driftB
      linePositions[e6 + 5] = curPos[b3 + 2]

      // Color edges subtly; opacity/contrast decreases with edge length
      const isProjEdge =
        activeCh === 5 &&
        kind === 'project' &&
        typeof projIdx === 'number' &&
        (nodes[a].projectIndex === projIdx || nodes[b].projectIndex === projIdx)

      const dx = linePositions[e6] - linePositions[e6 + 3]
      const dy = linePositions[e6 + 1] - linePositions[e6 + 4]
      const dz = linePositions[e6 + 2] - linePositions[e6 + 5]
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz)
      const lengthFade = Math.min(0.82, (len / (MAX_EDGE_LENGTH * 1.25)) * 0.72)

      const targetCol = isProjEdge ? accentColor : kind === 'exploring' ? mutedColor : baseColor
      edgeTmpColor.copy(targetCol).lerp(bgColor, isProjEdge ? lengthFade * 0.45 : lengthFade)

      lineColors[e6] = edgeTmpColor.r
      lineColors[e6 + 1] = edgeTmpColor.g
      lineColors[e6 + 2] = edgeTmpColor.b
      lineColors[e6 + 3] = edgeTmpColor.r
      lineColors[e6 + 4] = edgeTmpColor.g
      lineColors[e6 + 5] = edgeTmpColor.b
    }

    posAttr.needsUpdate = true
    colAttr.needsUpdate = true

    // Report FPS & draw calls for dev harness
    if (onStats) {
      fpsRef.current.frames += 1
      const now = performance.now()
      if (now - fpsRef.current.lastTime >= 500) {
        const fps = Math.round(
          (fpsRef.current.frames * 1000) / (now - fpsRef.current.lastTime)
        )
        fpsRef.current.frames = 0
        fpsRef.current.lastTime = now
        onStats({
          nodes: nodeCount,
          edges: edgeCount,
          drawCalls: gl.info.render.calls,
          fps,
        })
      }
    }
  })

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[sphereGeo, sphereMat, nodeCount]}
        frustumCulled={false}
      />
      <lineSegments
        ref={linesRef}
        geometry={lineGeo}
        material={lineMat}
        frustumCulled={false}
      />
    </group>
  )
}

export default function Constellation({
  chapter = 8,
  progress = null,
  theme = 'light',
  activeProjectIndex = 0,
  autoRotate = true,
  offsetX = 0,
  className = '',
  onStats,
}) {
  const containerRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState(true)
  const [isTabActive, setIsTabActive] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  )

  // Pause rendering when tab is hidden
  useEffect(() => {
    const onVis = () => setIsTabActive(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Pause rendering when canvas is scrolled off-screen
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.01 }
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const paused = !isVisible || !isTabActive
  const frameloop = paused ? 'never' : reducedMotion ? 'demand' : 'always'

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={frameloop}
        camera={{ position: [0, 0, 8.2], fov: 42, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <ConstellationScene
          chapter={chapter}
          progress={progress}
          theme={theme}
          activeProjectIndex={activeProjectIndex}
          reducedMotion={reducedMotion}
          autoRotate={autoRotate}
          offsetX={offsetX}
          onStats={onStats}
        />
      </Canvas>
    </div>
  )
}
