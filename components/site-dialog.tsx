'use client'

import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SiteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  eyebrow: string
  title: string
  size?: 'sm' | 'md'
  children: ReactNode
}

export function SiteDialog({
  open,
  onOpenChange,
  eyebrow,
  title,
  size = 'md',
  children,
}: SiteDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Viewport className="dialog-viewport">
          <Dialog.Popup
            className={cn('dialog-popup', size === 'sm' ? 'max-w-[460px]' : 'max-w-[640px]')}
          >
            <div className="dialog-scroll">
              <header className="flex flex-col gap-2.5 pr-10">
                <p className="eyebrow">{eyebrow}</p>
                <Dialog.Title className="text-balance font-serif text-[clamp(1.625rem,3.6vw,2.125rem)] font-medium leading-[1.12] tracking-[-0.015em] text-ink">
                  {title}
                </Dialog.Title>
              </header>
              <div className="mt-6">{children}</div>
            </div>

            <Dialog.Close className="dialog-close" aria-label="Close">
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
