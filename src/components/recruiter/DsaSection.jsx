import { dsa } from '../../data/dsa'
import { SectionLabel, StatBlock, TagChip } from '../ui'

export default function DsaSection() {
  return (
    <section
      id="dsa"
      className="py-16 border-t border-[var(--surface-hairline)] space-y-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <SectionLabel number="04">Problem Solving</SectionLabel>
          <h2 className="type-h2 text-[var(--surface-text)] m-0">
            Data Structures & Competitive Programming
          </h2>
        </div>
        <a
          href={dsa.links.codolio}
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono text-[var(--surface-accent-text)] hover:opacity-80 min-h-[44px] inline-flex items-center"
        >
          Codolio Profile ↗
        </a>
      </div>

      {/* 4 totals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBlock value={String(dsa.totals.solved)} caption="Total Solved" accent />
        <StatBlock value={String(dsa.totals.contests)} caption="Rated Contests" />
        <StatBlock value={String(dsa.totals.activeDays)} caption="Active Days" />
        <StatBlock value={`${dsa.totals.maxStreak}d`} caption="Max Streak" />
      </div>

      {/* Platform ratings + HackerRank */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4">
          <h3 className="type-h3 text-[var(--surface-text)] m-0">
            Contest Ratings
          </h3>
          <div className="divide-y divide-[var(--surface-hairline)]">
            {dsa.ratings.map((r) => (
              <div
                key={r.platform}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-medium text-[var(--surface-text)]">
                    {r.platform}
                  </div>
                  <div className="label-mono text-[var(--surface-muted)]">
                    {r.contests} contests {r.note ? `· ${r.note}` : ''}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-['Space_Grotesk'] font-semibold text-xl text-[var(--surface-accent-text)]">
                    {r.rating}
                  </div>
                  <div className="label-mono text-[var(--surface-muted)]">
                    Max {r.max}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-[4px] border border-[var(--surface-hairline)] space-y-4">
          <h3 className="type-h3 text-[var(--surface-text)] m-0">
            Top Topics & Fundamentals
          </h3>
          <p className="text-[15px] text-[var(--surface-muted)] m-0">
            DSA breakdown: {dsa.breakdown.dsa.easy} easy · {dsa.breakdown.dsa.medium} medium · {dsa.breakdown.dsa.hard} hard. HackerRank:{' '}
            {dsa.hackerrank.map((h) => `${h.stars}★ ${h.skill}`).join(', ')}.
          </p>
          <div className="flex flex-wrap gap-2">
            {dsa.topTopics.map((topic) => (
              <TagChip key={topic.name}>
                {topic.name} ({topic.count})
              </TagChip>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
