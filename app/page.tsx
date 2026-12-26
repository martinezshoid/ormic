import { AgentSection } from '@/components/agent-section'
import { Letter } from '@/components/letter'
import { PanelProvider } from '@/components/panel-provider'
import { ProgressLink } from '@/components/progress-link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SiteHero } from '@/components/site-hero'

export default function Page() {
  return (
    <PanelProvider>
      <div id="top" className="page-glow flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#letter"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to the letter
        </a>
        <SiteHeader />
        <main className="flex-1">
          <SiteHero />
          <Letter />
          <AgentSection />
          <ProgressLink />
        </main>
        <SiteFooter />
      </div>
    </PanelProvider>
  )
}
