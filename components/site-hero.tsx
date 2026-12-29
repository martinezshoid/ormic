import { OrmicAgent } from './brand-logos'

export function SiteHero() {
  return (
    <section className="relative mx-auto w-full max-w-[1120px] px-[var(--gut)] pb-2 pt-10 text-center sm:pt-16">
      <h1 className="reveal reveal-1 mx-auto max-w-[13ch] text-balance font-serif text-[clamp(3rem,8.6vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.025em] text-ink">
        Every mind starts <em className="font-light italic">small</em>
      </h1>

      <div className="reveal reveal-2 mx-auto mt-8 flex justify-center sm:mt-11">
        <OrmicAgent spin priority className="h-[clamp(228px,31vw,332px)] w-auto" />
      </div>

      <p className="reveal reveal-3 mx-auto mt-10 max-w-[27em] text-balance text-[18px] leading-[1.55] text-soft sm:mt-12 sm:text-[21px]">
        Ormic is an AI agent we’re storing onchain on Base, piece by piece, so that open weights stay
        open for good.
      </p>

      <p className="reveal reveal-4 mt-9 inline-flex items-center gap-3 text-[13px] tracking-[0.03em] text-faint sm:mt-11 sm:text-sm">
        <span aria-hidden="true" className="h-px w-6 bg-line" />
        An open letter · Base · December 2026
        <span aria-hidden="true" className="h-px w-6 bg-line" />
      </p>
    </section>
  )
}
