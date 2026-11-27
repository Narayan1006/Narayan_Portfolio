import { PROJECTS_DATA } from '../../data/projectsData'
import { JOURNEY_MILESTONES } from '../../data/storyData'

/**
 * Deterministic seeded PRNG (Mulberry32).
 * Guarantees identical node placement across WebGL and SVG without Math.random().
 */
function createRng(seed = 20260811) {
  let a = seed >>> 0
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const MAX_EDGE_LENGTH = 2.05

export const CLUSTER_CENTERS = {
  ai: [-1.85, 0.85, 0.15],
  backend: [1.85, 0.78, -0.1],
  fullstack: [0.0, -1.25, 0.2],
  core: [0.0, 0.12, 0.0],
}

export const DOMAIN_META = [
  { key: 'ai', label: 'AI / ML', center: CLUSTER_CENTERS.ai },
  { key: 'backend', label: 'BACKEND', center: CLUSTER_CENTERS.backend },
  { key: 'fullstack', label: 'FULL STACK', center: CLUSTER_CENTERS.fullstack },
]

// Explicit project -> domain affinities for meaningful edges
const PROJECT_DOMAIN_MAP = {
  'proj-verihire': ['ai', 'backend'],
  'proj-ranksense': ['ai'],
  'proj-factory-automation': ['ai', 'backend'],
  'proj-aerotwin': ['ai', 'backend'],
  'proj-fieldagent': ['fullstack', 'ai'],
  'proj-dealflow': ['fullstack', 'ai'],
}

const EXPLORING_LABELS = [
  'AI Engineering',
  'LLM Agents',
  'Cloud Deployment',
  'Open Source',
  'Competitive Prog.',
]

function dist3(a, b) {
  const dx = a[0] - b[0]
  const dy = a[1] - b[1]
  const dz = a[2] - b[2]
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

/**
 * Build the deterministic graph once at module load.
 * Enforces max degree (4 edges per node) and max edge length so the
 * constellation stays calm and architectural rather than tangled.
 */
function buildConstellationGraph() {
  const rng = createRng(10062026)
  const nodes = []
  const edges = []
  const degree = []
  const edgeSet = new Set()

  const addNode = (spec) => {
    const idx = nodes.length
    nodes.push({
      index: idx,
      baseSize: 0.032 + rng() * 0.018,
      phase: rng() * Math.PI * 2,
      ...spec,
    })
    degree.push(0)
    return idx
  }

  const tryAddEdge = (a, b, kind, { ignoreMaxLen = false, maxDeg = 4 } = {}) => {
    if (a === b) return false
    const key = a < b ? `${a}-${b}` : `${b}-${a}`
    if (edgeSet.has(key)) return false
    if (degree[a] >= maxDeg || degree[b] >= maxDeg) return false
    const len = dist3(nodes[a].home, nodes[b].home)
    if (!ignoreMaxLen && len > MAX_EDGE_LENGTH) return false
    edgeSet.add(key)
    degree[a] += 1
    degree[b] += 1
    edges.push({ a, b, kind, homeLength: len })
    return true
  }

  // 1. Core / Problem-Solving foundation nodes (8 nodes)
  const coreIndices = []
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2
    const r = i === 0 ? 0 : 0.34 + rng() * 0.28
    const idx = addNode({
      id: `core-${i}`,
      type: 'core',
      label: i === 0 ? 'Narayan Singh' : i <= 3 ? 'Problem Solving' : null,
      accent: i === 0,
      baseSize: i === 0 ? 0.064 : 0.034 + rng() * 0.014,
      home: [
        Math.cos(angle) * r,
        Math.sin(angle) * r * 0.85,
        (rng() - 0.5) * 0.3,
      ],
    })
    coreIndices.push(idx)
  }

  // Subtle core ring (keep degree <= 4)
  for (let i = 1; i < coreIndices.length; i++) {
    const next = i === coreIndices.length - 1 ? 1 : i + 1
    tryAddEdge(coreIndices[i], coreIndices[next], 'core')
    if (i <= 3) {
      tryAddEdge(coreIndices[0], coreIndices[i], 'core')
    }
  }

  // 2. Journey milestone nodes (6 nodes matching JOURNEY_MILESTONES)
  const journeyIndices = []
  const jCount = JOURNEY_MILESTONES.length
  for (let i = 0; i < jCount; i++) {
    const t = jCount > 1 ? i / (jCount - 1) : 0.5
    const idx = addNode({
      id: `journey-${i}`,
      type: 'journey',
      label: JOURNEY_MILESTONES[i].label,
      accent: Boolean(JOURNEY_MILESTONES[i].active),
      baseSize: JOURNEY_MILESTONES[i].active ? 0.056 : 0.04,
      home: [
        -1.65 + t * 3.3,
        -0.8 + t * 1.6 + Math.sin(t * Math.PI) * 0.16,
        (rng() - 0.5) * 0.18,
      ],
    })
    journeyIndices.push(idx)
  }
  for (let i = 0; i < journeyIndices.length - 1; i++) {
    tryAddEdge(journeyIndices[i], journeyIndices[i + 1], 'journey', { ignoreMaxLen: true })
  }
  tryAddEdge(coreIndices[0], journeyIndices[2], 'journey', { ignoreMaxLen: true })

  // 3. Domain clusters: AI/ML (28), Backend (28), Full Stack (28) = 84 nodes
  const domainGroups = {
    ai: [],
    backend: [],
    fullstack: [],
  }

  const domainSpecs = [
    { key: 'ai', type: 'domain-ai', count: 28, center: CLUSTER_CENTERS.ai },
    { key: 'backend', type: 'domain-backend', count: 28, center: CLUSTER_CENTERS.backend },
    { key: 'fullstack', type: 'domain-fullstack', count: 28, center: CLUSTER_CENTERS.fullstack },
  ]

  for (const spec of domainSpecs) {
    const [cx, cy, cz] = spec.center
    for (let i = 0; i < spec.count; i++) {
      const frac = (i + 0.5) / spec.count
      const radius = 0.2 + Math.sqrt(frac) * 0.98
      const theta = i * 2.399963 + rng() * 0.2
      const zOff = (rng() - 0.5) * 0.55

      const idx = addNode({
        id: `${spec.key}-${i}`,
        type: spec.type,
        accent: i === 0,
        baseSize: i === 0 ? 0.05 : 0.024 + rng() * 0.016,
        home: [
          cx + Math.cos(theta) * radius,
          cy + Math.sin(theta) * radius * 0.82,
          cz + zOff,
        ],
      })
      domainGroups[spec.key].push(idx)
    }

    // Connect each domain node to at most 2 nearest neighbors inside the cluster
    const group = domainGroups[spec.key]
    for (let i = 0; i < group.length; i++) {
      const aIdx = group[i]
      const aPos = nodes[aIdx].home
      const dists = []
      for (let j = 0; j < group.length; j++) {
        if (i === j) continue
        const bIdx = group[j]
        dists.push({ bIdx, d: dist3(aPos, nodes[bIdx].home) })
      }
      dists.sort((u, v) => u.d - v.d)
      let added = 0
      for (let k = 0; k < dists.length && added < 2; k++) {
        if (tryAddEdge(aIdx, dists[k].bIdx, spec.key)) {
          added += 1
        }
      }
    }

    // Link one problem-solving core node to each domain hub (shared foundation)
    const bridgeCoreIdx =
      spec.key === 'ai' ? coreIndices[1] : spec.key === 'backend' ? coreIndices[2] : coreIndices[3]
    tryAddEdge(bridgeCoreIdx, group[0], 'bridge', { ignoreMaxLen: true })
  }

  // 4. Project nodes (1:1 mapped to PROJECTS_DATA) — kept in accent color
  const projectIndices = []
  const pCount = PROJECTS_DATA.length
  for (let i = 0; i < pCount; i++) {
    const proj = PROJECTS_DATA[i]
    const angle = -Math.PI * 0.65 + (i / Math.max(1, pCount - 1)) * Math.PI * 1.3
    const rx = 1.75
    const ry = 1.05
    const idx = addNode({
      id: proj.id,
      projectId: proj.id,
      projectIndex: i,
      type: 'project',
      label: proj.name,
      accent: true,
      baseSize: 0.062,
      home: [
        Math.cos(angle) * rx,
        Math.sin(angle) * ry,
        i % 2 === 0 ? 0.3 : -0.18,
      ],
    })
    projectIndices.push(idx)

    // Connect project to nearest node in each of its mapped domains (respecting max degree 4)
    const domains = PROJECT_DOMAIN_MAP[proj.id] || ['ai']
    for (const dKey of domains) {
      const targetGroup = domainGroups[dKey] || coreIndices
      let bestIdx = targetGroup[0]
      let bestDist = Infinity
      for (const candidate of targetGroup) {
        if (degree[candidate] >= 4) continue
        const d = dist3(nodes[idx].home, nodes[candidate].home)
        if (d < bestDist) {
          bestDist = d
          bestIdx = candidate
        }
      }
      tryAddEdge(idx, bestIdx, 'project', { ignoreMaxLen: true })
    }
  }

  // 5. Exploring horizon nodes (5 nodes at outer perimeter)
  const exploringIndices = []
  for (let i = 0; i < EXPLORING_LABELS.length; i++) {
    const angle = (i / EXPLORING_LABELS.length) * Math.PI * 2 + 0.35
    const rx = 2.55
    const ry = 1.55
    const idx = addNode({
      id: `exploring-${i}`,
      type: 'exploring',
      label: EXPLORING_LABELS[i],
      accent: false,
      baseSize: 0.04,
      home: [
        Math.cos(angle) * rx,
        Math.sin(angle) * ry,
        -0.4,
      ],
    })
    exploringIndices.push(idx)

    // Connect to nearest domain node
    const dKeys = ['ai', 'backend', 'fullstack']
    const group = domainGroups[dKeys[i % 3]]
    let bestIdx = group[0]
    let bestDist = Infinity
    for (const candidate of group) {
      if (degree[candidate] >= 4) continue
      const d = dist3(nodes[idx].home, nodes[candidate].home)
      if (d < bestDist) {
        bestDist = d
        bestIdx = candidate
      }
    }
    tryAddEdge(idx, bestIdx, 'exploring', { ignoreMaxLen: true })
  }

  // Precompute Developer-at-Laptop wireframe positions & edges for Chapter 8 (and Gateway)
  const silhouettePositions = []
  const silhouetteEdges = []

  // 0..11: Head circle (12 nodes)
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2
    silhouettePositions.push([-0.82 + Math.cos(a) * 0.27, 1.05 + Math.sin(a) * 0.29, 0.08])
  }
  for (let k = 0; k < 12; k++) {
    silhouetteEdges.push({ a: k, b: (k + 1) % 12, kind: 'silhouette' })
  }

  // 12..19: Torso & neck (8 nodes)
  const torsoPts = [
    [-0.82, 0.76, 0.06],  // 12 neck
    [-1.08, 0.56, 0.04],  // 13 upper back
    [-1.18, 0.14, 0.02],  // 14 mid back
    [-1.14, -0.32, 0.02], // 15 lower back / hip
    [-0.64, -0.32, 0.06], // 16 front hip
    [-0.56, 0.14, 0.08],  // 17 chest
    [-0.60, 0.58, 0.10],  // 18 front shoulder
    [-0.72, 0.72, 0.08],  // 19 collar
  ]
  torsoPts.forEach((p) => silhouettePositions.push(p))
  for (let k = 12; k < 19; k++) {
    silhouetteEdges.push({ a: k, b: k + 1, kind: 'silhouette' })
  }
  silhouetteEdges.push({ a: 19, b: 12, kind: 'silhouette' })
  silhouetteEdges.push({ a: 12, b: 9, kind: 'silhouette' })
  silhouetteEdges.push({ a: 14, b: 17, kind: 'silhouette' })

  // 20..25: Arms & hands reaching to laptop keyboard (6 nodes)
  const armPts = [
    [-0.60, 0.52, 0.14], // 20 near shoulder
    [-0.34, 0.10, 0.16], // 21 near elbow
    [0.20, -0.01, 0.12], // 22 near hand
    [-0.76, 0.50, -0.08],// 23 far shoulder
    [-0.46, 0.16, -0.06],// 24 far elbow
    [0.10, 0.01, -0.04], // 25 far hand
  ]
  armPts.forEach((p) => silhouettePositions.push(p))
  silhouetteEdges.push({ a: 20, b: 21, kind: 'silhouette' })
  silhouetteEdges.push({ a: 21, b: 22, kind: 'silhouette' })
  silhouetteEdges.push({ a: 23, b: 24, kind: 'silhouette' })
  silhouetteEdges.push({ a: 24, b: 25, kind: 'silhouette' })

  // 26..30: Seated legs & feet (5 nodes)
  const legPts = [
    [-0.64, -0.32, 0.06], // 26 hip
    [-0.08, -0.38, 0.08], // 27 knee
    [0.04, -1.12, 0.08],  // 28 ankle
    [0.22, -1.12, 0.10],  // 29 toe
    [-0.14, -1.12, -0.05],// 30 back foot
  ]
  legPts.forEach((p) => silhouettePositions.push(p))
  silhouetteEdges.push({ a: 26, b: 27, kind: 'silhouette' })
  silhouetteEdges.push({ a: 27, b: 28, kind: 'silhouette' })
  silhouetteEdges.push({ a: 28, b: 29, kind: 'silhouette' })
  silhouetteEdges.push({ a: 27, b: 30, kind: 'silhouette' })

  // 31..38: Minimalist chair (8 nodes)
  const chairPts = [
    [-1.40, 0.66, -0.05], // 31 backrest top
    [-1.36, 0.12, -0.05], // 32 backrest mid
    [-1.32, -0.44, -0.05],// 33 seat back
    [-0.60, -0.44, -0.05],// 34 seat front
    [-0.96, -0.44, -0.05],// 35 stem top
    [-0.96, -1.12, -0.05],// 36 stem bottom
    [-1.34, -1.12, -0.05],// 37 base left
    [-0.58, -1.12, -0.05],// 38 base right
  ]
  chairPts.forEach((p) => silhouettePositions.push(p))
  silhouetteEdges.push({ a: 31, b: 32, kind: 'silhouette' })
  silhouetteEdges.push({ a: 32, b: 33, kind: 'silhouette' })
  silhouetteEdges.push({ a: 33, b: 34, kind: 'silhouette' })
  silhouetteEdges.push({ a: 35, b: 36, kind: 'silhouette' })
  silhouetteEdges.push({ a: 37, b: 38, kind: 'silhouette' })

  // 39..48: Open Laptop + glowing screen nodes (10 nodes)
  const laptopPts = [
    [0.18, -0.05, 0.08], // 39 keyboard front
    [0.54, -0.05, 0.08], // 40 keyboard mid
    [0.90, -0.05, 0.08], // 41 hinge
    [1.22, 0.70, 0.08],  // 42 screen top
    [1.14, 0.72, -0.10], // 43 screen back top
    [0.86, -0.04, -0.10],// 44 screen back hinge
    [0.98, 0.24, 0.06],  // 45 screen inner 1
    [1.06, 0.46, 0.06],  // 46 screen inner 2
    [0.86, 0.20, -0.04], // 47 screen inner 3
    [0.94, 0.42, -0.04], // 48 screen inner 4
  ]
  laptopPts.forEach((p) => silhouettePositions.push(p))
  silhouetteEdges.push({ a: 39, b: 40, kind: 'silhouette' })
  silhouetteEdges.push({ a: 40, b: 41, kind: 'silhouette' })
  silhouetteEdges.push({ a: 41, b: 42, kind: 'silhouette' })
  silhouetteEdges.push({ a: 42, b: 43, kind: 'silhouette' })
  silhouetteEdges.push({ a: 43, b: 44, kind: 'silhouette' })
  silhouetteEdges.push({ a: 44, b: 41, kind: 'silhouette' })
  silhouetteEdges.push({ a: 45, b: 46, kind: 'silhouette' })
  silhouetteEdges.push({ a: 47, b: 48, kind: 'silhouette' })
  silhouetteEdges.push({ a: 45, b: 47, kind: 'silhouette' })
  silhouetteEdges.push({ a: 46, b: 48, kind: 'silhouette' })

  // 49..56: Desk surface & legs (8 nodes)
  const deskPts = [
    [-0.38, -0.09, 0.12], // 49 desk left
    [0.24, -0.09, 0.12],  // 50 desk mid-left
    [0.92, -0.09, 0.12],  // 51 desk mid-right
    [1.58, -0.09, 0.12],  // 52 desk right
    [-0.24, -0.09, -0.08],// 53 left leg top
    [-0.24, -1.12, -0.08],// 54 left leg bottom
    [1.42, -0.09, -0.08], // 55 right leg top
    [1.42, -1.12, -0.08], // 56 right leg bottom
  ]
  deskPts.forEach((p) => silhouettePositions.push(p))
  silhouetteEdges.push({ a: 49, b: 50, kind: 'silhouette' })
  silhouetteEdges.push({ a: 50, b: 51, kind: 'silhouette' })
  silhouetteEdges.push({ a: 51, b: 52, kind: 'silhouette' })
  silhouetteEdges.push({ a: 53, b: 54, kind: 'silhouette' })
  silhouetteEdges.push({ a: 55, b: 56, kind: 'silhouette' })

  // 57..74: Subtle constellation arc rising from the laptop screen (18 nodes)
  for (let k = 0; k < 18; k++) {
    const t = k / 17
    const px = 0.45 + t * 1.15 + Math.sin(k * 1.9) * 0.16
    const py = 0.85 + Math.sin(t * Math.PI) * 0.55 + (k % 3 - 1) * 0.18
    const pz = ((k % 5) - 2) * 0.12
    silhouettePositions.push([px, py, pz])
    if (k > 0) {
      silhouetteEdges.push({ a: 57 + k - 1, b: 57 + k, kind: 'silhouette' })
    }
  }
  silhouetteEdges.push({ a: 42, b: 57, kind: 'silhouette' })
  silhouetteEdges.push({ a: 43, b: 62, kind: 'silhouette' })

  // Append silhouetteEdges to edges (filtered by chapter in renderers)
  for (const se of silhouetteEdges) {
    if (se.a < nodes.length && se.b < nodes.length) {
      edges.push(se)
    }
  }

  // Precompute chapter layouts (1..8)
  const layouts = {}
  for (let ch = 1; ch <= 8; ch++) {
    layouts[ch] = nodes.map((node, i) => {
      const [hx, hy, hz] = node.home

      if (ch === 1) {
        if (i === 0) return { pos: [0, 0, 0], scale: 1.85, emphasis: 1.0 }
        return { pos: [hx * 0.12, hy * 0.12, hz * 0.12], scale: 0, emphasis: 0 }
      }

      if (ch === 2) {
        if (node.type === 'core') {
          return { pos: [hx * 1.4, hy * 1.4, hz], scale: 1.15, emphasis: i === 0 ? 1.0 : 0.7 }
        }
        if (node.type.startsWith('domain-') && node.index % 4 === 0) {
          return { pos: [hx * 0.55, hy * 0.55, hz * 0.5], scale: 0.8, emphasis: 0.4 }
        }
        return { pos: [hx * 0.5, hy * 0.5, hz * 0.5], scale: 0, emphasis: 0 }
      }

      if (ch === 3) {
        if (node.type === 'journey') {
          return { pos: [hx * 1.02, hy * 1.02, 0.25], scale: 1.35, emphasis: node.accent ? 1.0 : 0.85 }
        }
        if (node.type === 'core') {
          return { pos: [hx * 0.6, hy * 0.6 - 0.45, -0.4], scale: 0.62, emphasis: 0.35 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 0.72, hy * 0.52, -0.95], scale: 0.38, emphasis: 0.2 }
        }
        return { pos: [hx * 0.75, hy * 0.75, -1.0], scale: 0, emphasis: 0 }
      }

      if (ch === 4) {
        if (node.type === 'core') {
          return { pos: [hx * 0.85, hy * 0.85, 0.1], scale: 1.05, emphasis: 0.9 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 1.04, hy * 1.04, hz], scale: 1.0, emphasis: node.accent ? 1.0 : 0.65 }
        }
        return { pos: [hx, hy, -0.6], scale: 0, emphasis: 0 }
      }

      if (ch === 5) {
        if (node.type === 'project') {
          return { pos: [hx * 0.95, hy * 0.95, 0.45], scale: 1.35, emphasis: 0.95 }
        }
        if (node.type === 'core') {
          return { pos: [hx * 0.6, hy * 0.6, -0.3], scale: 0.68, emphasis: 0.4 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 0.8, hy * 0.8, -0.65], scale: 0.55, emphasis: 0.3 }
        }
        return { pos: [hx, hy, -0.8], scale: 0, emphasis: 0 }
      }

      if (ch === 6) {
        if (node.type === 'exploring') {
          return { pos: [hx * 1.05, hy * 1.05, -0.9], scale: 0.35, emphasis: 0.15 }
        }
        return { pos: [hx * 1.05, hy * 1.05, hz - 0.55], scale: 0.82, emphasis: 0.36 }
      }

      if (ch === 7) {
        if (node.type === 'exploring') {
          return { pos: [hx * 1.18, hy * 1.14, 0.25], scale: 1.25, emphasis: 0.95 }
        }
        if (node.type === 'core' || node.type.startsWith('domain-')) {
          return { pos: [hx * 1.12, hy * 1.08, hz - 0.2], scale: 0.92, emphasis: 0.55 }
        }
        return { pos: [hx * 1.12, hy * 1.08, -0.3], scale: 0.78, emphasis: 0.45 }
      }

      // Chapter 8: End / Gateway — assembled developer-at-laptop wireframe
      if (i < silhouettePositions.length) {
        const isScreenAccent = i >= 45 && i <= 48
        return {
          pos: silhouettePositions[i],
          scale: isScreenAccent ? 1.35 : i >= 57 ? 0.72 : 1.05,
          emphasis: isScreenAccent ? 1.0 : i >= 57 ? 0.5 : 0.85,
        }
      }
      return {
        pos: [hx * 0.9, hy * 0.9, hz - 0.5],
        scale: 0,
        emphasis: 0,
      }
    })
  }

  return {
    nodes,
    edges,
    layouts,
    projectIndices,
    journeyIndices,
    exploringIndices,
  }
}

export const CONSTELLATION_GRAPH = buildConstellationGraph()

export const CHAPTER_PROGRESS_STOPS = [
  0.0,   // 1 Hello
  0.12,  // 2 Identity
  0.24,  // 3 Journey
  0.38,  // 4 Domains
  0.54,  // 5 Projects
  0.72,  // 6 Certificates
  0.86,  // 7 Exploring
  1.0,   // 8 End
]

export function resolveChapterBlend(chapter, progress) {
  if (typeof chapter === 'number' && progress == null) {
    const clamped = Math.max(1, Math.min(8, Math.round(chapter)))
    return { fromChapter: clamped, toChapter: clamped, alpha: 0 }
  }

  const p = Math.max(0, Math.min(1, progress ?? 0))
  for (let i = 0; i < CHAPTER_PROGRESS_STOPS.length - 1; i++) {
    const start = CHAPTER_PROGRESS_STOPS[i]
    const end = CHAPTER_PROGRESS_STOPS[i + 1]
    if (p <= end || i === CHAPTER_PROGRESS_STOPS.length - 2) {
      const span = end - start || 1
      const raw = Math.max(0, Math.min(1, (p - start) / span))
      const alpha = raw * raw * (3 - 2 * raw)
      return { fromChapter: i + 1, toChapter: i + 2, alpha }
    }
  }
  return { fromChapter: 8, toChapter: 8, alpha: 0 }
}
