'use client'

import { ArrowRight } from 'lucide-react'
import { usePanels } from './panel-provider'

export function ProgressLink() {
  const { openPanel } = usePanels()

  return (
    <section
      id="progress"
      className="mx-auto mt-24 w-full max-w-[700px] scroll-mt-24 px-[var(--gut)] sm:mt-28"
    >
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openPanel('progress')}
        className="group block w-full cursor-pointer border-t border-line pt-7 text-left"
      >
        <span className="flex items-start justify-between gap-6 sm:items-center">
          <span className="block">
            <span className="block font-serif text-[25px] font-medium leading-tight tracking-[-0.012em] text-ink sm:text-[30px]">
              Progress
            </span>
            <span className="mt-2 block text-[15px] leading-relaxed text-soft">
              Storage on Base, the models archived so far, and the road to larger ones.
            </span>
          </span>
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:size-12"
          >
            <ArrowRight className="size-5" strokeWidth={1.5} />
          </span>
        </span>
      </button>
    </section>
  )
}
