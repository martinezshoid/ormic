import Image from 'next/image'
import { cn } from '@/lib/utils'

type OrmicMarkProps = {
  className?: string
  size?: number
  priority?: boolean
  label?: string
}

export function OrmicMark({ className, size, priority = false, label }: OrmicMarkProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative block aspect-[479/414] shrink-0 overflow-hidden', className)}
      style={size ? { width: size } : undefined}
    >
      <Image
        src="/ormic.png"
        alt=""
        width={800}
        height={800}
        priority={priority}
        draggable={false}
        className="absolute max-w-none select-none"
        style={{ width: '167%', height: 'auto', left: '-35.1%', top: '-52.7%' }}
      />
    </span>
  )
}
