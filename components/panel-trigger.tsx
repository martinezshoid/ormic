'use client'

import type { ReactNode } from 'react'
import type { PanelId } from '@/lib/content'
import { usePanels } from './panel-provider'

type PanelTriggerProps = {
  panel: PanelId
  className?: string
  children: ReactNode
  'aria-label'?: string
}

export function PanelTrigger({ panel, className, children, ...rest }: PanelTriggerProps) {
  const { openPanel } = usePanels()

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => openPanel(panel)}
      {...rest}
    >
      {children}
    </button>
  )
}
