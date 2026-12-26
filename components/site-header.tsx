import { BrandSeal } from './brand-seal'
import { PanelTrigger } from './panel-trigger'

export function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto w-full max-w-[1120px] px-[var(--gut)]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-5 sm:pt-7">
        <a
          href="#top"
          className="group order-1 inline-flex items-center gap-3"
          aria-label="Ormic — back to top"
        >
          <BrandSeal
            size={38}
            className="transition-transform duration-700 ease-out group-hover:rotate-[18deg]"
          />
          <span className="font-serif text-[21px] font-medium leading-none tracking-[-0.015em] text-ink sm:text-[23px]">
            Ormic
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-end gap-0.5 sm:order-2 sm:ml-auto sm:w-auto"
        >
          <PanelTrigger
            panel="status"
            className="nav-link"
            aria-label="How far along the agent is"
          >
            <span className="sm:hidden">How far along</span>
            <span className="hidden sm:inline">How far along the agent is</span>
          </PanelTrigger>
          <a href="#agent" className="nav-link">
            Agent
          </a>
        </nav>

        <PanelTrigger panel="ormic" className="pill-button order-2 sm:order-3">
          $ORMIC
        </PanelTrigger>
      </div>
    </header>
  )
}
