'use client'

import { ArrowUpRight } from 'lucide-react'
import { X_URL } from '@/lib/content'
import { OrmicMark } from './brand-logos'
import { PanelTrigger } from './panel-trigger'

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-20 w-full max-w-[700px] px-[var(--gut)] pb-14 sm:mt-24">
      <div className="flex flex-col gap-7 border-t border-line pt-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <a href="#top" className="inline-flex" aria-label="Ormic — back to top">
            <OrmicMark className="w-8 sm:w-9" />
          </a>
          <p className="mt-4 max-w-[21em] text-[15px] leading-relaxed text-soft">
            An AI agent stored onchain, piece by piece, so that open weights stay open for good.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-1 sm:shrink-0 sm:justify-end">
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link gap-1"
          >
            X
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <PanelTrigger panel="privacy" className="nav-link">
            Privacy
          </PanelTrigger>
          <PanelTrigger panel="terms" className="nav-link">
            Terms
          </PanelTrigger>
        </nav>
      </div>

      <p className="mt-10 text-[14px] leading-relaxed text-faint">
        © 2026 Ormic. Independent and unaffiliated with Anthropic and Base.
      </p>
    </footer>
  )
}
