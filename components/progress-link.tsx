import { ArrowRight } from 'lucide-react'

export function ProgressLink() {
  return (
    <section
      id="progress"
      className="mx-auto mt-24 w-full max-w-[700px] scroll-mt-24 px-[var(--gut)] sm:mt-28"
    >
      <a href="#progress" className="group block border-t border-line pt-7">
        <div className="flex items-start justify-between gap-6 sm:items-center">
          <div>
            <h2 className="font-serif text-[25px] font-medium leading-tight tracking-[-0.012em] text-ink sm:text-[30px]">
              How far along she is
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-soft">
              What is stored now, and what comes next.
            </p>
          </div>
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:size-12"
          >
            <ArrowRight className="size-5" strokeWidth={1.5} />
          </span>
        </div>
      </a>
    </section>
  )
}
