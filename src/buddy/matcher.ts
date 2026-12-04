import { ANSWER_BANK, type AnswerEntry, type BuddyAction } from './answerBank.ts'

export type MatchContext = {
  lastCategory?: AnswerEntry['category']
  lastTopic?: string
  currentPage?: number
  fallbackIndex?: number
}

export type MatchResult = {
  entry: AnswerEntry
  score: number
  isFallback: boolean
  followUps: string[]
  action?: BuddyAction
  nextContext: MatchContext
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
  'can', 'may', 'might', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by',
  'from', 'as', 'into', 'about', 'like', 'through', 'after', 'over', 'between',
  'out', 'against', 'during', 'without', 'before', 'under', 'around', 'among',
  'me', 'my', 'i', 'you', 'your', 'we', 'our', 'he', 'his', 'him', 'she', 'her',
  'they', 'their', 'please', 'pls', 'plz', 'tell', 'give', 'show', 'know',
  'want', 'just', 'really', 'very', 'some', 'any', 'what', 'which', 'who',
])

const PRONOUN_CUES = new Set([
  'it', 'that', 'this', 'more', 'details', 'explain', 'elaborate', 'link', 'demo', 'stack', 'tech',
])

const PAGE_TOPIC_MAP: Record<number, string> = {
  1: 'narayan',
  2: 'projects',
  3: 'verihire',
  4: 'ranksense',
  5: 'experience',
  6: 'contact',
}

export function stem(word: string): string {
  if (word.length <= 3) return word
  if (word.endsWith('ies') && word.length > 4) return word.slice(0, -3) + 'y'
  if (word.endsWith('ing') && word.length > 5) return word.slice(0, -3)
  if (word.endsWith('ed') && word.length > 4) return word.slice(0, -2)
  if (word.endsWith('es') && word.length > 4) return word.slice(0, -2)
  if (word.endsWith('s') && !word.endsWith('ss') && word.length > 3) return word.slice(0, -1)
  return word
}

export function normalizeText(raw: string): {
  cleaned: string
  tokens: string[]
  stemmed: string[]
  rawTokens: string[]
} {
  const cleaned = raw
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const rawTokens = cleaned ? cleaned.split(' ') : []
  const tokens = rawTokens.filter((t) => !STOPWORDS.has(t))
  const effectiveTokens = tokens.length > 0 ? tokens : rawTokens
  const stemmed = effectiveTokens.map(stem)

  return { cleaned, tokens: effectiveTokens, stemmed, rawTokens }
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m

  const dp = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= n; j++) {
      const temp = dp[j]
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1])
      }
      prev = temp
    }
  }
  return dp[n]
}

function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0
  const setA = new Set(a)
  const setB = new Set(b)
  let intersection = 0
  for (const item of setA) {
    if (setB.has(item)) intersection++
  }
  const union = setA.size + setB.size - intersection
  return union === 0 ? 0 : intersection / union
}

type ScoredEntry = {
  entry: AnswerEntry
  score: number
}

const CANDIDATES = ANSWER_BANK.filter((e) => e.category !== 'fallback')
const FALLBACKS = ANSWER_BANK.filter((e) => e.category === 'fallback')

function scoreEntries(query: string, ctx: MatchContext): ScoredEntry[] {
  const { cleaned, tokens, stemmed, rawTokens } = normalizeText(query)
  if (rawTokens.length === 0) return []

  const hasPronounCue = rawTokens.some((t) => PRONOUN_CUES.has(t))
  const activePageTopic = ctx.currentPage !== undefined ? PAGE_TOPIC_MAP[ctx.currentPage] : undefined

  const scored: ScoredEntry[] = []

  for (const entry of CANDIDATES) {
    let score = 0
    const matchedKeywords = new Set<string>()

    // 1. Weighted keyword matching (exact, stem, fuzzy Levenshtein 1-2)
    for (const kw of entry.keywords) {
      const kwNorm = kw.toLowerCase()
      if (STOPWORDS.has(kwNorm)) continue
      const kwStem = stem(kwNorm)

      if (tokens.includes(kwNorm) || rawTokens.includes(kwNorm)) {
        score += 3.0
        matchedKeywords.add(kwNorm)
        continue
      }
      if (stemmed.includes(kwStem)) {
        score += 2.2
        matchedKeywords.add(kwNorm)
        continue
      }

      // Fuzzy match for typos (Levenshtein 1 for >=4 chars, 2 for >=6 chars)
      const maxDist = kwNorm.length >= 6 ? 2 : kwNorm.length >= 4 ? 1 : 0
      if (maxDist > 0) {
        let bestDist = Infinity
        for (const t of tokens) {
          if (Math.abs(t.length - kwNorm.length) <= maxDist) {
            const d = levenshtein(t, kwNorm)
            if (d <= maxDist && d < bestDist) bestDist = d
          }
        }
        if (bestDist === 1) {
          score += 1.7
          matchedKeywords.add(kwNorm)
        } else if (bestDist === 2) {
          score += 1.15
          matchedKeywords.add(kwNorm)
        }
      }
    }

    // 2. Pattern token overlap (Jaccard + exact phrase bonus)
    let bestPatternScore = 0
    for (const pat of entry.patterns) {
      const patNorm = normalizeText(pat)
      if (patNorm.cleaned === cleaned) {
        bestPatternScore = Math.max(bestPatternScore, 9.0)
        break
      }
      if (cleaned.includes(patNorm.cleaned) && patNorm.cleaned.length >= 5) {
        bestPatternScore = Math.max(bestPatternScore, 5.5)
      }
      const sim = jaccard(stemmed, patNorm.stemmed)
      if (sim > 0) {
        bestPatternScore = Math.max(bestPatternScore, sim * 6.5)
      }
    }
    score += bestPatternScore

    // 3. Continuity & context boosts (only when there is some signal or pronoun cue)
    if (score > 0 && ctx.lastCategory && entry.category === ctx.lastCategory) {
      score += 0.7
    }

    if (hasPronounCue && ctx.lastTopic && entry.topic === ctx.lastTopic) {
      score += score > 0 ? 2.8 : 1.9
    } else if (hasPronounCue && !ctx.lastTopic && activePageTopic && entry.topic === activePageTopic) {
      score += score > 0 ? 2.0 : 1.4
    } else if (score > 0 && activePageTopic && entry.topic === activePageTopic) {
      score += 0.45
    }

    if (score > 0) {
      scored.push({ entry, score })
    }
  }

  scored.sort((a, b) => b.score - a.score)
  return scored
}

const CONFIDENCE_THRESHOLD = 2.75

export function matchQuestion(query: string, ctx: MatchContext = {}): MatchResult {
  const scored = scoreEntries(query, ctx)
  const best = scored[0]

  if (!best || best.score < CONFIDENCE_THRESHOLD) {
    const idx = (ctx.fallbackIndex ?? 0) % FALLBACKS.length
    const fb = FALLBACKS[idx]
    return {
      entry: fb,
      score: best?.score ?? 0,
      isFallback: true,
      followUps: fb.followUps,
      nextContext: {
        ...ctx,
        fallbackIndex: idx + 1,
      },
    }
  }

  const chips = [...best.entry.followUps]

  // Multi-intent detection: split on "and" / "," / "&" / "also"
  const clauses = query
    .split(/\s+(?:and|also)\s+|[,&]+/i)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).length >= 2)

  let multiIntentChip: string | null = null
  if (clauses.length >= 2) {
    for (const clause of clauses.slice(1)) {
      const subScored = scoreEntries(clause, ctx)
      const subBest = subScored[0]
      if (
        subBest &&
        subBest.score >= 2.6 &&
        subBest.entry.id !== best.entry.id &&
        subBest.entry.patterns[0]
      ) {
        multiIntentChip = subBest.entry.patterns[0]
        break
      }
    }
  }

  // Runner-up "Did you mean...?" chip if two distinct entries are close
  const runnerUp = scored[1]
  let didYouMeanChip: string | null = null
  if (
    !multiIntentChip &&
    runnerUp &&
    runnerUp.score >= CONFIDENCE_THRESHOLD &&
    runnerUp.entry.topic !== best.entry.topic &&
    runnerUp.score >= best.score * 0.82 &&
    best.score - runnerUp.score < 1.8 &&
    runnerUp.entry.patterns[0]
  ) {
    didYouMeanChip = `Did you mean: ${runnerUp.entry.patterns[0]}?`
  }

  const finalChips = [
    ...(multiIntentChip ? [multiIntentChip] : []),
    ...(didYouMeanChip ? [didYouMeanChip] : []),
    ...chips,
  ].slice(0, 4)

  return {
    entry: best.entry,
    score: Number(best.score.toFixed(2)),
    isFallback: false,
    followUps: finalChips,
    action: best.entry.action,
    nextContext: {
      ...ctx,
      lastCategory: best.entry.category,
      lastTopic: best.entry.topic ?? ctx.lastTopic,
    },
  }
}
