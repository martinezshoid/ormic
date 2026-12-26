import { ROADMAP, STATUS } from '@/lib/content'

export function ProgressPanel() {
  return (
    <div className="flex flex-col gap-9">
      <section aria-labelledby="progress-storage">
        <h3
          id="progress-storage"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft"
        >
          Storage on Base
        </h3>

        <div className="mt-4 flex flex-col gap-5">
          <StorageMeter label="Model 02 — current model" status="100% written" percent={100} />
          <StorageMeter label="Model 03 — next model" status="Queued" percent={0} />
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-soft">
          {STATUS.modelsStored} models archived, {STATUS.piecesWritten} pieces written to Base. Each
          piece is checked against the model’s fingerprint before it is accepted, and once written it
          cannot be edited or removed.
        </p>
      </section>

      <section aria-labelledby="progress-roadmap">
        <h3
          id="progress-roadmap"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft"
        >
          Roadmap
        </h3>

        <ol className="mt-4 flex flex-col">
          {ROADMAP.map((phase, index) => (
            <li
              key={phase.state}
              className={
                index === 0
                  ? 'grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 pb-4'
                  : 'grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-t border-line py-4'
              }
            >
              <span
                className="state-tag mt-0.5 self-start"
                data-state={phase.state === 'Now' ? 'now' : undefined}
              >
                {phase.state}
              </span>
              <div>
                <p className="font-serif text-[18px] leading-snug text-ink">{phase.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">{phase.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="progress-ormic"
        className="rounded-[10px] border border-line bg-sink px-5 py-5"
      >
        <h3
          id="progress-ormic"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft"
        >
          How $ORMIC helps
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-prose">
          $ORMIC is the economic layer of the archive. It funds the storage of each new model,
          supports the agent’s growth once a model lands, and gives the people who build on Ormic a
          stake in what comes next.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-soft">
          Nothing about the weights depends on the token’s price. What has been written to Base stays
          written.
        </p>
      </section>
    </div>
  )
}

function StorageMeter({
  label,
  status,
  percent,
}: {
  label: string
  status: string
  percent: number
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] text-ink">{label}</p>
        <p className="text-[13px] whitespace-nowrap text-soft">{status}</p>
      </div>
      <div
        className="meter"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={status}
      >
        <div className="meter-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
