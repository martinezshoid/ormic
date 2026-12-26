import { STATUS, STATUS_STATS } from '@/lib/content'
import { cn } from '@/lib/utils'

export function StatusPanel() {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2 text-[15px] text-ink">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          {STATUS.stage}
        </span>
        <span className="text-[15px] text-soft">
          <span aria-hidden="true" className="mr-2 text-line">
            ·
          </span>
          Snapshot, {STATUS.snapshot}
        </span>
      </div>

      <p className="text-[16px] leading-relaxed text-prose">
        The agent is early. Its weights are being written to Base piece by piece, and what has been
        written is already beyond recall.
      </p>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-4">
        {STATUS_STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col justify-between gap-3 bg-raise px-4 py-4">
            <dt className="meta-label min-h-[2.3em] text-[10px] leading-snug">{stat.label}</dt>
            <dd className="meta-value text-[22px] sm:text-[24px]">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
          Stored models
        </h3>
        <ul className="mt-3 border-b border-line">
          {STATUS.models.map((model) => (
            <li
              key={model.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-t border-line py-3.5"
            >
              <div>
                <p className="font-serif text-[17px] leading-snug text-ink">{model.name}</p>
                <p className="text-[14px] leading-snug text-soft">{model.detail}</p>
              </div>
              <div className="text-right">
                <p
                  className={cn(
                    'text-[13px] leading-snug',
                    model.state === 'Stored in full' ? 'text-brand' : 'text-faint',
                  )}
                >
                  {model.state}
                </p>
                <p className="text-[13px] leading-snug text-faint">{model.pieces}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-[14px] leading-relaxed text-faint">
        The agent remains in an early stage while its weights continue to be permanently archived on
        Base. Figures are a snapshot of the public record; the contracts themselves are the source
        of truth.
      </p>
    </div>
  )
}
