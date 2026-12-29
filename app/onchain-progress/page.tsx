import type { Metadata } from 'next'
import { OnchainProgress } from '@/components/onchain-progress'
import { PanelProvider } from '@/components/panel-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

const title = 'Onchain Progress'
const description = 'Tracking the permanent storage of open AI weights on Base.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/onchain-progress',
  },
  openGraph: {
    title: `${title} — Ormic`,
    description,
    url: 'https://ormic.xyz/onchain-progress',
    type: 'website',
    siteName: 'Ormic',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} — Ormic`,
    description,
  },
}

export default function OnchainProgressPage() {
  return (
    <PanelProvider>
      <div id="top" className="page-glow flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#onchain"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to onchain progress
        </a>
        <SiteHeader onHome={false} />
        <main id="onchain" className="flex-1">
          <OnchainProgress />
        </main>
        <SiteFooter />
      </div>
    </PanelProvider>
  )
}
