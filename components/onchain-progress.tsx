import { ArrowUpRight } from 'lucide-react'
import { BASESCAN_URL, BUY_URL, ONCHAIN_STATS, ONCHAIN_TIMELINE, STATUS } from '@/lib/content'
import { cn } from '@/lib/utils'

export function OnchainProgress() {
  return (
    <div className="mx-auto w-full max-w-[880px] px-[var(--gut)] pb-2 pt-12 sm:pt-20">
      <header className="reveal reveal-1 max-w-[640px]">
        <p className="eyebrow">The record on Base</p>
        <h1 className="mt-4 text-balance font-serif text-[clamp(2.75rem,6.6vw,4.25rem)] font-normal leading-[1.0] tracking-[-0.022em] text-ink">
          Onchain Progress
        </h1>
        <p className="mt-6 max-w-[30em] text-balance text-[18px] leading-[1.55] text-soft sm:mt-7 sm:text-[20px]">
          Tracking the permanent storage of open AI weights on Base.
        </p>
        <p className="mt-8 inline-flex items-center gap-3 text-[13px] tracking-[0.03em] text-faint sm:mt-9">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          Snapshot · {STATUS.snapshot}
        </p>
      </header>

      <section aria-label="Onchain summary" className="reveal reveal-2 mt-11 sm:mt-16">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[10px] border border-line bg-line min-[520px]:grid-cols-2 lg:grid-cols-4">
          {ONCHAIN_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-5 bg-sink px-5 py-5">
              <dt className="meta-label min-h-[3em] max-w-[15em] text-[10.5px] leading-snug lg:min-h-[4.125em]">
                {stat.label}
              </dt>
              <dd>
                <p
                  className={cn(
                    'font-serif text-[27px] font-medium leading-none tracking-[-0.015em] text-ink',
                    stat.verified && 'flex items-center gap-2.5',
                  )}
                >
                  {stat.verified && (
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
                  )}
                  {stat.value}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-soft">{stat.note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="onchain-milestones" className="reveal reveal-3 mt-16 sm:mt-24">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h2
            id="onchain-milestones"
            className="font-serif text-[24px] font-medium leading-tight tracking-[-0.012em] text-ink sm:text-[28px]"
          >
            Recent milestones
          </h2>
          <p className="shrink-0 text-[13px] text-faint">Newest first</p>
        </div>

        <ol className="flex flex-col">
          {ONCHAIN_TIMELINE.map((entry, index) => (
            <li
              key={entry.title}
              className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-line py-5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:py-6"
            >
              <div className="flex items-center gap-2.5 sm:items-baseline">
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-1.5 shrink-0 self-center rounded-full sm:self-start sm:translate-y-[0.45em]',
                    index === 0 ? 'bg-brand' : 'bg-line',
                  )}
                />
                <span className="whitespace-nowrap font-mono text-[12px] leading-relaxed text-faint">
                  {entry.date}
                </span>
              </div>
              <div>
                <p className="meta-label text-[10.5px]">{entry.kind}</p>
                <p className="mt-1.5 font-serif text-[18px] leading-snug text-ink">
                  {entry.title}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">{entry.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 flex flex-col gap-4 rounded-[10px] border border-line bg-sink px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div>
          <p className="text-[15px] leading-relaxed text-prose">
            The contracts on Base are the source of truth.
          </p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-faint">
            Figures reflect a snapshot from {STATUS.snapshot}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={BASESCAN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1.5 text-[14px] text-ink"
          >
            View on Basescan
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1.5 text-[14px] text-ink"
          >
            Buy $ORMIC
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>
    </div>
  )
}
