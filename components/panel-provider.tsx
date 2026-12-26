'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { PanelId } from '@/lib/content'
import { OrmicPanel } from './panels/ormic-panel'
import { PrivacyPanel, TermsPanel } from './panels/legal-panel'
import { ProgressPanel } from './panels/progress-panel'
import { StatusPanel } from './panels/status-panel'
import { SiteDialog } from './site-dialog'

type PanelMeta = {
  eyebrow: string
  title: string
  size: 'sm' | 'md'
  body: ReactNode
}

const PANELS: Record<PanelId, PanelMeta> = {
  ormic: {
    eyebrow: '$ORMIC',
    title: 'Contract address coming soon.',
    size: 'sm',
    body: <OrmicPanel />,
  },
  status: {
    eyebrow: 'Status',
    title: 'How far along the agent is',
    size: 'md',
    body: <StatusPanel />,
  },
  progress: {
    eyebrow: 'Progress',
    title: 'What is stored, and what comes next',
    size: 'md',
    body: <ProgressPanel />,
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy policy',
    size: 'md',
    body: <PrivacyPanel />,
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of use',
    size: 'md',
    body: <TermsPanel />,
  },
}

type PanelContextValue = {
  openPanel: (panel: PanelId) => void
}

const PanelContext = createContext<PanelContextValue | null>(null)

export function usePanels() {
  const context = useContext(PanelContext)
  if (!context) {
    throw new Error('usePanels must be used within a PanelProvider')
  }
  return context
}

export function PanelProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<{ id: PanelId; open: boolean }>({ id: 'ormic', open: false })

  const openPanel = useCallback((id: PanelId) => {
    setPanel({ id, open: true })
  }, [])

  const handleOpenChange = useCallback((open: boolean) => {
    setPanel((current) => ({ ...current, open }))
  }, [])

  const value = useMemo(() => ({ openPanel }), [openPanel])
  const meta = PANELS[panel.id]

  return (
    <PanelContext.Provider value={value}>
      {children}
      <SiteDialog
        open={panel.open}
        onOpenChange={handleOpenChange}
        eyebrow={meta.eyebrow}
        title={meta.title}
        size={meta.size}
      >
        {meta.body}
      </SiteDialog>
    </PanelContext.Provider>
  )
}
