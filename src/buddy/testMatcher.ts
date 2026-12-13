import { ANSWER_BANK } from './answerBank.ts'
import { matchQuestion, type MatchContext } from './matcher.ts'

console.log(`Total answer bank entries: ${ANSWER_BANK.length}`)

const queries: Array<{ q: string; page?: number; note?: string }> = [
  { q: 'hey yolk!' },
  { q: 'who is narayan?' },
  { q: 'what does he do' },
  { q: 'whre is he based?' }, // typo
  { q: 'how many dsa prblems solved?' }, // typo
  { q: 'does he know pyhton and pytorch?' }, // typo + multi
  { q: 'tell me about verihire ai' },
  { q: 'what is its tech stack?', note: 'pronoun follow-up -> verihire' },
  { q: 'how fast is ranksense' },
  { q: 'tell me about factory digital twin' },
  { q: 'what is aerotwin' },
  { q: 'tell me about oneoff' },
  { q: 'how does oneoff handle security and concurrency?' },
  { q: 'dealflow insurance automation' },
  { q: 'yukti software internshp', note: 'typo' },
  { q: 'what is his cgpa and college?' },
  { q: 'any cs50 or aws certifcates?' }, // typo
  { q: 'is he open to internships?' },
  { q: 'what are his rates?' },
  { q: 'how to contact him and download resume?' }, // multi-intent
  { q: 'what is his github?' },
  { q: 'linkedin profile pls' },
  { q: 'coffee or tea?' },
  { q: 'tell me a joke lol' },
  { q: 'how was this portfolio built?' },
  { q: 'take me to projects', note: 'nav action' },
  { q: 'show contact', note: 'nav action' },
  { q: 'go to about', note: 'nav action' },
  { q: 'start over', note: 'nav action' },
  { q: 'are u using chatgpt?' },
  { q: 'do u sleep?' },
  { q: 'any easter egs?' }, // typo
  { q: 'thx buddy' }, // slang
  { q: 'cya later' }, // slang
  { q: 'what is the weather on mars right now?' }, // fallback
  { q: 'can you bake a chocolate cake?' }, // fallback
]

let ctx: MatchContext = {}
for (const item of queries) {
  const res = matchQuestion(item.q, { ...ctx, currentPage: item.page ?? ctx.currentPage })
  ctx = res.nextContext
  const tag = res.isFallback ? 'FALLBACK' : res.action ? `NAV(${res.action.page})` : 'MATCH'
  console.log(
    `[${tag}] "${item.q}" -> ${res.entry.id} (score: ${res.score})${item.note ? ` [${item.note}]` : ''}`
  )
}
