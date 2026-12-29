import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { BUY_URL, CHART_URL } from '@/lib/content'
import { OrmicMark } from './brand-logos'
import { PanelTrigger } from './panel-trigger'

export function SiteHeader({ onHome = true }: { onHome?: boolean }) {
  const homeHref = onHome ? '#top' : '/'
  const agentHref = onHome ? '#agent' : '/#agent'

  return (
    <header className="relative z-20 mx-auto w-full max-w-[1120px] px-[var(--gut)]">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-5 sm:gap-x-5 sm:pt-7">
        <a
          href={homeHref}
          className="group order-1 inline-flex items-center gap-2.5"
          aria-label={onHome ? 'Ormic — back to top' : 'Ormic — home'}
        >
          <OrmicMark priority className="w-9 sm:w-10" />
          <span className="font-serif text-[21px] font-medium leading-none tracking-[-0.015em] text-ink sm:text-[23px]">
            Ormic
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-end gap-0.5 lg:order-2 lg:ml-auto lg:w-auto"
        >
          <PanelTrigger
            panel="status"
            className="nav-link"
            aria-label="How far along the agent is"
          >
            <span className="sm:hidden">How far along</span>
            <span className="hidden sm:inline">How far along the agent is</span>
          </PanelTrigger>
          <a href={agentHref} className="nav-link">
            Agent
          </a>
          <Link
            href="/onchain-progress"
            className="nav-link"
            aria-current={onHome ? undefined : 'page'}
          >
            Onchain Progress
          </Link>
        </nav>

        <div className="order-2 ml-auto flex items-center gap-1.5 lg:order-3 lg:gap-2">
          <PanelTrigger panel="ormic" className="pill-button">
            $ORMIC
          </PanelTrigger>
          <a
            href={CHART_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-button no-underline"
          >
            Chart
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-button-solid"
          >
            Buy $ORMIC
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </header>
  )
}
