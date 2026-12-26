import { SOURCES } from '@/lib/content'
import { OrmicMark } from './ormic-mark'

export function SiteFooter() {
  return (
    <footer
      id="ant"
      className="mx-auto mt-20 w-full max-w-[700px] scroll-mt-24 px-[var(--gut)] pb-14 sm:mt-24"
    >
      <section aria-labelledby="sources-heading">
        <h2
          id="sources-heading"
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-soft"
        >
          Sources
        </h2>

        <ul className="mt-5 border-b border-line">
          {SOURCES.map((source) => (
            <li
              key={source.title}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 border-t border-line py-3.5"
            >
              <div>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link font-serif text-[17px] leading-snug text-ink"
                >
                  {source.title}
                </a>
                <span className="mt-0.5 block text-[14px] leading-snug text-soft">
                  {source.author}
                </span>
              </div>
              <span className="text-[13px] text-soft">{source.tag}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 flex flex-col gap-6 border-t border-line pt-7 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Ormic — back to top">
            <OrmicMark size={32} />
            <span className="font-serif text-[20px] font-medium leading-none tracking-[-0.015em] text-ink">
              Ormic
            </span>
          </a>
          <p className="mt-3 max-w-[25em] text-[15px] leading-relaxed text-soft">
            An AI stored onchain, piece by piece, so that open weights stay open for good.
          </p>
        </div>
        <p className="text-[14px] text-soft sm:pt-1.5">© 2026 Ormic</p>
      </div>
    </footer>
  )
}
