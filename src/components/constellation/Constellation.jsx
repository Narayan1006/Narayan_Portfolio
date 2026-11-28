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
  TextureLoader,
  SRGBColorSpace,
  DoubleSide,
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

const GRID_N = 22
const PLANE_SIZE = 4.2

function seededRand(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildImageShardData() {
  const rng = seededRand(20261127)
  const triCount = GRID_N * GRID_N * 2
  const uvs = new Float32Array(triCount * 6)
  const targetCentroids = new Float32Array(triCount * 3)
  const scatterCentroids = new Float32Array(triCount * 3)
  const localVerts = new Float32Array(triCount * 9)
  const scatterRot = new Float32Array(triCount * 3)

  const cell = PLANE_SIZE / GRID_N
  const half = PLANE_SIZE / 2
  let tIdx = 0

  for (let iy = 0; iy < GRID_N; iy++) {
    for (let ix = 0; ix < GRID_N; ix++) {
      const x0 = -half + ix * cell
      const x1 = x0 + cell
      const y0 = -half + iy * cell
      const y1 = y0 + cell

      const u0 = ix / GRID_N
      const u1 = (ix + 1) / GRID_N
      const v0 = iy / GRID_N
      const v1 = (iy + 1) / GRID_N

      const tris = [
        [
          [x0, y0, u0, v0],
          [x1, y0, u1, v0],
          [x1, y1, u1, v1],
        ],
        [
          [x0, y0, u0, v0],
          [x1, y1, u1, v1],
          [x0, y1, u0, v1],
        ],
      ]

      for (const tri of tris) {
        const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3
        const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3

        const c3 = tIdx * 3
        targetCentroids[c3] = cx
        targetCentroids[c3 + 1] = cy
        targetCentroids[c3 + 2] = 0

        // Scattered 3D position for the torn-down state
        const angle = rng() * Math.PI * 2
        const rad = 0.8 + rng() * 2.2
        scatterCentroids[c3] = cx * 1.45 + Math.cos(angle) * rad * 0.65
        scatterCentroids[c3 + 1] = cy * 1.25 + Math.sin(angle) * rad * 0.55
        scatterCentroids[c3 + 2] = (rng() - 0.5) * 2.4

        scatterRot[c3] = (rng() - 0.5) * Math.PI * 2.2
        scatterRot[c3 + 1] = (rng() - 0.5) * Math.PI * 2.2
        scatterRot[c3 + 2] = (rng() - 0.5) * Math.PI * 2.2

        const v9 = tIdx * 9
        const u6 = tIdx * 6
        for (let k = 0; k < 3; k++) {
          localVerts[v9 + k * 3] = tri[k][0] - cx
          localVerts[v9 + k * 3 + 1] = tri[k][1] - cy
          localVerts[v9 + k * 3 + 2] = 0
          uvs[u6 + k * 2] = tri[k][2]
          uvs[u6 + k * 2 + 1] = tri[k][3]
        }

        tIdx += 1
      }
    }
  }

  return { triCount, uvs, targetCentroids, scatterCentroids, localVerts, scatterRot }
}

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
  const shardMeshRef = useRef()
  const groupRef = useRef()
  const { gl, invalidate } = useThree()

  const stateRef = useRef({ chapter, progress, theme, activeProjectIndex, reducedMotion, autoRotate, offsetX })
  stateRef.current = { chapter, progress, theme, activeProjectIndex, reducedMotion, autoRotate, offsetX }

  // Entrance assembly animation for Gateway (chapter=8, progress=null)
  const gatewayAssembleRef = useRef(reducedMotion ? 1 : 0)

  const dummy = useMemo(() => new Object3D(), [])
  const tmpColor = useMemo(() => new Color(), [])
  const accentColor = useMemo(() => new Color(ACCENT_HEX), [])
  const bgColor = useMemo(() => new Color(), [])
  const baseColor = useMemo(() => new Color(), [])
  const mutedColor = useMemo(() => new Color(), [])
  const edgeTmpColor = useMemo(() => new Color(), [])

  const curPos = useMemo(() => new Float32Array(nodeCount * 3), [nodeCount])
  const curScale = useMemo(() => new Float32Array(nodeCount), [nodeCount])
  const linePositions = useMemo(() => new Float32Array(edgeCount * 6), [edgeCount])
  const lineColors = useMemo(() => new Float32Array(edgeCount * 6), [edgeCount])

  const sphereGeo = useMemo(() => new IcosahedronGeometry(1, 1), [])
  const sphereMat = useMemo(
    () => new MeshBasicMaterial({ toneMapped: false }),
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

  // UV-mapped image shard mesh (1 draw call)
  const shardData = useMemo(() => buildImageShardData(), [])
  const shardPositions = useMemo(
    () => new Float32Array(shardData.triCount * 9),
    [shardData.triCount]
  )
  const shardGeo = useMemo(() => {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(shardPositions, 3))
    geo.setAttribute('uv', new BufferAttribute(shardData.uvs, 2))
    return geo
  }, [shardPositions, shardData.uvs])

  const shardTexture = useMemo(() => {
    const tex = new TextureLoader().load('/hero-developer.webp')
    tex.colorSpace = SRGBColorSpace
    return tex
  }, [])

  const shardMat = useMemo(
    () =>
      new MeshBasicMaterial({
        map: shardTexture,
        transparent: true,
        alphaTest: 0.02,
        side: DoubleSide,
        toneMapped: false,
      }),
    [shardTexture]
  )

  const fpsRef = useRef({ frames: 0, lastTime: performance.now() })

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

  useEffect(() => {
    return () => {
      sphereGeo.dispose()
      sphereMat.dispose()
      lineGeo.dispose()
      lineMat.dispose()
      shardGeo.dispose()
      shardMat.dispose()
      shardTexture.dispose()
    }
  }, [sphereGeo, sphereMat, lineGeo, lineMat, shardGeo, shardMat, shardTexture])

  useEffect(() => {
    if (reducedMotion) {
      gatewayAssembleRef.current = 1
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

    groupRef.current.position.x += (targetOffsetX - groupRef.current.position.x) * lerpFactor

    // Gentle sway (calmer when assembled into picture)
    const isGatewayMode = prog == null && ch === 8
    if (isGatewayMode && !isReduced) {
      gatewayAssembleRef.current = Math.min(1, gatewayAssembleRef.current + delta * 0.95)
    }

    // Compute image assembly factor [0..1]
    let assembleT = 0
    let shardVisibility = 0
    if (isGatewayMode) {
      assembleT = 0
      shardVisibility = 0
    } else {
      const p = prog ?? 0
      // Chapters 1..7: shards follow their assigned Constellation node (bloom, journey, 3 clusters, projects)
      // Chapter 8 (0.78 -> 0.98): shards fly from their Constellation nodes into the assembled picture
      shardVisibility = Math.max(0, Math.min(1, (p - 0.04) / 0.10))
      if (p >= 0.78) {
        const rawA = Math.max(0, Math.min(1, (p - 0.78) / 0.20))
        assembleT = rawA * rawA * (3 - 2 * rawA)
      } else {
        assembleT = 0
      }
    }

    if (!isReduced && rotate) {
      const swayAmt = 0.12 * (1 - assembleT * 0.65)
      groupRef.current.rotation.y = Math.sin(elapsed * 0.25) * swayAmt
      groupRef.current.rotation.x = Math.cos(elapsed * 0.2) * (swayAmt * 0.3)
    } else if (isReduced) {
      groupRef.current.rotation.set(0, 0, 0)
    }

    // Update Constellation nodes first so shards can track curPos & curScale per chapter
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
        if (isReduced) {
          tmpColor.copy(accentColor)
        } else {
          // Slow staggered luminosity pulse (2.5s - 4s period, no scale jump)
          const periodSpeed = 1.57 + (nodes[i].phase % 0.94)
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * periodSpeed + nodes[i].phase)
          tmpColor.copy(mutedColor).lerp(accentColor, 0.55 + 0.45 * pulse)
        }
      } else {
        tmpColor.copy(mutedColor).lerp(baseColor, Math.min(1, emph))
      }
      meshRef.current.setColorAt(i, tmpColor)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }

    // Update UV-mapped image shards (anchored to Constellation nodes in Ch 1-7, assembled in Ch 8)
    if (shardMeshRef.current) {
      const { triCount, targetCentroids, scatterCentroids, localVerts, scatterRot } = shardData
      shardMat.opacity = shardVisibility
      shardMeshRef.current.visible = shardVisibility > 0.01

      const explode = 1 - assembleT

      for (let t = 0; t < triCount; t++) {
        const c3 = t * 3
        const nodeIdx = t % nodeCount
        const n3 = nodeIdx * 3
        const nodeVis = Math.min(1, curScale[nodeIdx])

        // In Story mode (Ch 1-7), each shard orbits its assigned Constellation node
        // In Gateway mode, shards fly in from scatterCentroids
        const originX = isGatewayMode
          ? scatterCentroids[c3]
          : curPos[n3] + scatterCentroids[c3] * 0.14
        const originY = isGatewayMode
          ? scatterCentroids[c3 + 1]
          : curPos[n3 + 1] + scatterCentroids[c3 + 1] * 0.14
        const originZ = isGatewayMode
          ? scatterCentroids[c3 + 2]
          : curPos[n3 + 2] + scatterCentroids[c3 + 2] * 0.14

        const cx = targetCentroids[c3] * assembleT + originX * explode
        const cy = targetCentroids[c3 + 1] * assembleT + originY * explode
        const cz = targetCentroids[c3 + 2] * assembleT + originZ * explode

        const baseShardScale = isGatewayMode ? 0.35 : 0.38 * nodeVis
        const shardScale = baseShardScale * explode + assembleT

        const rx = scatterRot[c3] * explode
        const ry = scatterRot[c3 + 1] * explode
        const rz = scatterRot[c3 + 2] * explode

        const cosZ = Math.cos(rz)
        const sinZ = Math.sin(rz)
        const cosY = Math.cos(ry)
        const sinY = Math.sin(ry)
        const cosX = Math.cos(rx)

        const v9 = t * 9
        for (let k = 0; k < 3; k++) {
          const lx = localVerts[v9 + k * 3] * shardScale
          const ly = localVerts[v9 + k * 3 + 1] * shardScale

          const x1 = lx * cosZ - ly * sinZ
          const y1 = lx * sinZ + ly * cosZ
          const x2 = x1 * cosY
          const z2 = -x1 * sinY
          const y2 = y1 * cosX

          shardPositions[v9 + k * 3] = cx + x2
          shardPositions[v9 + k * 3 + 1] = cy + y2
          shardPositions[v9 + k * 3 + 2] = cz + z2
        }
      }
      shardGeo.attributes.position.needsUpdate = true
    }

    // Update hairline edges
    const posAttr = lineGeo.attributes.position
    const colAttr = lineGeo.attributes.color
    lineMat.opacity = activeCh === 8 ? 0.14 : activeCh === 6 ? 0.16 : isDark ? 0.28 : 0.34

    for (let e = 0; e < edgeCount; e++) {
      const { a, b, kind } = edges[e]
      const sa = curScale[a]
      const sb = curScale[b]
      const e6 = e * 6

      if (sa < 0.03 || sb < 0.03) {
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
      <mesh
        ref={shardMeshRef}
        geometry={shardGeo}
        material={shardMat}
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

  useEffect(() => {
    const onVis = () => setIsTabActive(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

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
