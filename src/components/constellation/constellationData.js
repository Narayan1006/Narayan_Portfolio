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

      // Chapter 8: End — expansive full-background composition
      return {
        pos: [hx * 1.48, hy * 1.32, hz],
        scale: node.type === 'project' ? 1.15 : node.type === 'exploring' ? 0.92 : 1.02,
        emphasis: node.accent ? 1.0 : 0.68,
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
