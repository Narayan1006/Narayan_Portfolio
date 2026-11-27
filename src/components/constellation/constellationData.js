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

export const CLUSTER_CENTERS = {
  ai: [-2.15, 0.95, 0.15],
  backend: [2.15, 0.85, -0.1],
  fullstack: [0.0, -1.45, 0.2],
  core: [0.0, 0.15, 0.0],
}

export const DOMAIN_META = [
  { key: 'ai', label: 'AI / ML', center: CLUSTER_CENTERS.ai },
  { key: 'backend', label: 'BACKEND', center: CLUSTER_CENTERS.backend },
  { key: 'fullstack', label: 'FULL STACK', center: CLUSTER_CENTERS.fullstack },
]

// Explicit project -> domain affinities for meaningful edges
const PROJECT_DOMAIN_MAP = {
  'proj-verihire': ['ai', 'backend', 'fullstack'],
  'proj-ranksense': ['ai', 'core'],
  'proj-factory-automation': ['ai', 'backend'],
  'proj-aerotwin': ['ai', 'backend'],
  'proj-fieldagent': ['fullstack', 'ai'],
  'proj-dealflow': ['fullstack', 'ai', 'backend'],
}

const EXPLORING_LABELS = [
  'AI Engineering',
  'LLM Agents',
  'Cloud Deployment',
  'Open Source',
  'Competitive Prog.',
]

/**
 * Build the deterministic graph once at module load.
 * Total: ~128 nodes, ~195 logical/local edges.
 */
function buildConstellationGraph() {
  const rng = createRng(10062026)
  const nodes = []
  const edges = []

  const addNode = (spec) => {
    const idx = nodes.length
    nodes.push({
      index: idx,
      baseSize: 0.036 + rng() * 0.022,
      phase: rng() * Math.PI * 2,
      ...spec,
    })
    return idx
  }

  // 1. Core / Problem-Solving foundation nodes (10 nodes)
  // Node 0 is the primary origin point for Chapter 1 (Hello).
  const coreIndices = []
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2
    const r = i === 0 ? 0 : 0.38 + rng() * 0.35
    const idx = addNode({
      id: `core-${i}`,
      type: 'core',
      label: i === 0 ? 'Narayan Singh' : i <= 3 ? 'Problem Solving' : null,
      accent: i === 0,
      baseSize: i === 0 ? 0.072 : 0.038 + rng() * 0.015,
      home: [
        Math.cos(angle) * r,
        Math.sin(angle) * r * 0.85,
        (rng() - 0.5) * 0.35,
      ],
    })
    coreIndices.push(idx)
  }

  // Connect core hub cleanly
  for (let i = 1; i < coreIndices.length; i++) {
    edges.push({ a: coreIndices[0], b: coreIndices[i], kind: 'core' })
    const next = i === coreIndices.length - 1 ? 1 : i + 1
    if (i % 2 === 1) {
      edges.push({ a: coreIndices[i], b: coreIndices[next], kind: 'core' })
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
      baseSize: JOURNEY_MILESTONES[i].active ? 0.062 : 0.044,
      home: [
        -1.9 + t * 3.8,
        -0.95 + t * 1.9 + Math.sin(t * Math.PI) * 0.18,
        (rng() - 0.5) * 0.2,
      ],
    })
    journeyIndices.push(idx)
  }
  for (let i = 0; i < journeyIndices.length - 1; i++) {
    edges.push({ a: journeyIndices[i], b: journeyIndices[i + 1], kind: 'journey' })
  }
  edges.push({ a: coreIndices[0], b: journeyIndices[2], kind: 'journey' })
  edges.push({ a: coreIndices[0], b: journeyIndices[jCount - 1], kind: 'journey' })

  // 3. Domain clusters: AI/ML (32), Backend (32), Full Stack (32) = 96 nodes
  const domainGroups = {
    ai: [],
    backend: [],
    fullstack: [],
  }

  const domainSpecs = [
    { key: 'ai', type: 'domain-ai', count: 32, center: CLUSTER_CENTERS.ai },
    { key: 'backend', type: 'domain-backend', count: 32, center: CLUSTER_CENTERS.backend },
    { key: 'fullstack', type: 'domain-fullstack', count: 32, center: CLUSTER_CENTERS.fullstack },
  ]

  for (const spec of domainSpecs) {
    const [cx, cy, cz] = spec.center
    for (let i = 0; i < spec.count; i++) {
      // Structured golden-angle spiral within cluster radius so nodes never clump or explode
      const frac = (i + 0.5) / spec.count
      const radius = 0.22 + Math.sqrt(frac) * 1.15
      const theta = i * 2.399963 + rng() * 0.22
      const zOff = (rng() - 0.5) * 0.65

      const idx = addNode({
        id: `${spec.key}-${i}`,
        type: spec.type,
        accent: i === 0,
        baseSize: i === 0 ? 0.056 : 0.026 + rng() * 0.018,
        home: [
          cx + Math.cos(theta) * radius,
          cy + Math.sin(theta) * radius * 0.82,
          cz + zOff,
        ],
        localOffset: [
          Math.cos(theta) * radius,
          Math.sin(theta) * radius * 0.82,
          zOff,
        ],
      })
      domainGroups[spec.key].push(idx)
    }

    // Connect each domain node to its 2 nearest neighbors inside the cluster
    const group = domainGroups[spec.key]
    for (let i = 0; i < group.length; i++) {
      const aIdx = group[i]
      const aPos = nodes[aIdx].home
      const dists = []
      for (let j = 0; j < group.length; j++) {
        if (i === j) continue
        const bIdx = group[j]
        const bPos = nodes[bIdx].home
        const dx = aPos[0] - bPos[0]
        const dy = aPos[1] - bPos[1]
        const dz = aPos[2] - bPos[2]
        dists.push({ bIdx, d: dx * dx + dy * dy + dz * dz })
      }
      dists.sort((u, v) => u.d - v.d)
      for (let k = 0; k < 2; k++) {
        const bIdx = dists[k].bIdx
        if (aIdx < bIdx) {
          edges.push({ a: aIdx, b: bIdx, kind: spec.key })
        }
      }
    }

    // Link problem-solving core nodes to each domain hub (shared foundation)
    edges.push({ a: coreIndices[1], b: group[0], kind: 'bridge' })
    edges.push({ a: coreIndices[2], b: group[1], kind: 'bridge' })
    edges.push({ a: coreIndices[3], b: group[2], kind: 'bridge' })
  }

  // 4. Project nodes (1:1 mapped to PROJECTS_DATA)
  const projectIndices = []
  const pCount = PROJECTS_DATA.length
  for (let i = 0; i < pCount; i++) {
    const proj = PROJECTS_DATA[i]
    const angle = -Math.PI * 0.68 + (i / Math.max(1, pCount - 1)) * Math.PI * 1.36
    const rx = 2.05
    const ry = 1.25
    const idx = addNode({
      id: proj.id,
      projectId: proj.id,
      projectIndex: i,
      type: 'project',
      label: proj.name,
      accent: true,
      baseSize: 0.068,
      home: [
        Math.cos(angle) * rx,
        Math.sin(angle) * ry,
        (i % 2 === 0 ? 0.35 : -0.2),
      ],
    })
    projectIndices.push(idx)

    // Link each project to its logical domain hubs
    const domains = PROJECT_DOMAIN_MAP[proj.id] || ['ai']
    for (const dKey of domains) {
      const targetGroup = domainGroups[dKey] || coreIndices
      const targetNode = targetGroup[i % Math.min(4, targetGroup.length)]
      edges.push({ a: idx, b: targetNode, kind: 'project' })
    }
    edges.push({ a: idx, b: coreIndices[0], kind: 'project' })
  }

  // 5. Exploring horizon nodes (5 nodes at outer perimeter)
  const exploringIndices = []
  for (let i = 0; i < EXPLORING_LABELS.length; i++) {
    const angle = (i / EXPLORING_LABELS.length) * Math.PI * 2 + 0.35
    const rx = 3.15
    const ry = 1.95
    const idx = addNode({
      id: `exploring-${i}`,
      type: 'exploring',
      label: EXPLORING_LABELS[i],
      accent: false,
      baseSize: 0.044,
      home: [
        Math.cos(angle) * rx,
        Math.sin(angle) * ry,
        -0.45,
      ],
    })
    exploringIndices.push(idx)
    // Faint connection back to nearest domain hub
    const dKeys = ['ai', 'backend', 'fullstack']
    const hub = domainGroups[dKeys[i % 3]][i % 3]
    edges.push({ a: idx, b: hub, kind: 'exploring' })
  }

  // Precompute chapter layouts (1..8) for every node: { pos: [x,y,z], scale, emphasis }
  const layouts = {}
  for (let ch = 1; ch <= 8; ch++) {
    layouts[ch] = nodes.map((node, i) => {
      const [hx, hy, hz] = node.home

      // Chapter 1: Hello — single bright point of light
      if (ch === 1) {
        if (i === 0) {
          return { pos: [0, 0, 0], scale: 1.85, emphasis: 1.0 }
        }
        return { pos: [hx * 0.12, hy * 0.12, hz * 0.12], scale: 0, emphasis: 0 }
      }

      // Chapter 2: Identity — blooms into a small connected core graph
      if (ch === 2) {
        if (node.type === 'core') {
          return { pos: [hx * 1.45, hy * 1.45, hz], scale: 1.15, emphasis: i === 0 ? 1.0 : 0.7 }
        }
        if (node.type.startsWith('domain-') && node.index % 4 === 0) {
          return { pos: [hx * 0.55, hy * 0.55, hz * 0.5], scale: 0.8, emphasis: 0.4 }
        }
        return { pos: [hx * 0.5, hy * 0.5, hz * 0.5], scale: 0, emphasis: 0 }
      }

      // Chapter 3: Journey — nodes align along a clean ascending timeline path
      if (ch === 3) {
        if (node.type === 'journey') {
          return { pos: [hx * 1.05, hy * 1.05, 0.25], scale: 1.35, emphasis: node.accent ? 1.0 : 0.85 }
        }
        if (node.type === 'core') {
          return { pos: [hx * 0.65, hy * 0.65 - 0.5, -0.4], scale: 0.65, emphasis: 0.35 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 0.75, hy * 0.55, -0.95], scale: 0.4, emphasis: 0.2 }
        }
        return { pos: [hx * 0.8, hy * 0.8, -1.0], scale: 0, emphasis: 0 }
      }

      // Chapter 4: Domains — 3 distinct clusters + shared problem-solving core
      if (ch === 4) {
        if (node.type === 'core') {
          return { pos: [hx * 0.85, hy * 0.85, 0.1], scale: 1.05, emphasis: 0.9 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 1.06, hy * 1.06, hz], scale: 1.0, emphasis: node.accent ? 1.0 : 0.65 }
        }
        return { pos: [hx, hy, -0.6], scale: 0, emphasis: 0 }
      }

      // Chapter 5: Projects — project nodes brought forward in a clear arc
      if (ch === 5) {
        if (node.type === 'project') {
          return { pos: [hx * 0.95, hy * 0.95, 0.45], scale: 1.35, emphasis: 0.95 }
        }
        if (node.type === 'core') {
          return { pos: [hx * 0.6, hy * 0.6, -0.3], scale: 0.7, emphasis: 0.4 }
        }
        if (node.type.startsWith('domain-')) {
          return { pos: [hx * 0.82, hy * 0.82, -0.65], scale: 0.58, emphasis: 0.3 }
        }
        return { pos: [hx, hy, -0.8], scale: 0, emphasis: 0 }
      }

      // Chapter 6: Certificates — graph dims and recedes
      if (ch === 6) {
        if (node.type === 'exploring') {
          return { pos: [hx, hy, -2.0], scale: 0, emphasis: 0 }
        }
        return { pos: [hx * 0.92, hy * 0.92, hz - 1.85], scale: 0.48, emphasis: 0.18 }
      }

      // Chapter 7: Exploring — unfinished outer nodes appear at the perimeter
      if (ch === 7) {
        if (node.type === 'exploring') {
          return { pos: [hx, hy, 0.25], scale: 1.25, emphasis: 0.95 }
        }
        if (node.type === 'core' || node.type.startsWith('domain-')) {
          return { pos: [hx * 0.78, hy * 0.78, hz - 0.35], scale: 0.75, emphasis: 0.4 }
        }
        return { pos: [hx * 0.8, hy * 0.8, -0.5], scale: 0.45, emphasis: 0.25 }
      }

      // Chapter 8: End — balanced, calm full composition
      return {
        pos: [hx * 0.92, hy * 0.92, hz],
        scale: node.type === 'exploring' ? 0.72 : 0.96,
        emphasis: node.accent ? 1.0 : 0.6,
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

// Chapter scroll progress thresholds for 8 chapters (used to interpolate smoothly)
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

/**
 * Given a normalized scroll progress [0..1] or explicit chapter [1..8],
 * returns { fromChapter, toChapter, alpha }.
 */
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
      // Smoothstep easing for calm transitions
      const alpha = raw * raw * (3 - 2 * raw)
      return { fromChapter: i + 1, toChapter: i + 2, alpha }
    }
  }
  return { fromChapter: 8, toChapter: 8, alpha: 0 }
}
