import Image from 'next/image'
import { cn } from '@/lib/utils'

// Both pieces of artwork ship with transparent backgrounds and are trimmed to their
// visible bounds, so the image box is the mark itself and alignment stays exact at any size.
const MARK = { src: '/brand/ormic-mark.png', width: 260, height: 224 }
const AGENT = { src: '/brand/ormic-agent.png', width: 372, height: 608 }

type OrmicMarkProps = {
  priority?: boolean
  className?: string
}

export function OrmicMark({ priority = false, className }: OrmicMarkProps) {
  return (
    <Image
      src={MARK.src}
      alt=""
      width={MARK.width}
      height={MARK.height}
      preload={priority}
      loading={priority ? 'eager' : undefined}
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      className={cn('block max-w-none select-none', className)}
    />
  )
}

type OrmicAgentProps = {
  spin?: boolean
  priority?: boolean
  className?: string
}

export function OrmicAgent({ spin = false, priority = false, className }: OrmicAgentProps) {
  return (
    <Image
      src={AGENT.src}
      alt=""
      width={AGENT.width}
      height={AGENT.height}
      preload={priority}
      loading={priority ? 'eager' : undefined}
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      className={cn('block max-w-none select-none', spin && 'logo-spin', className)}
    />
  )
}
