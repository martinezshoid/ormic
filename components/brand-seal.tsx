import Image from 'next/image'
import { cn } from '@/lib/utils'

type BrandSealProps = {
  size?: number
  spin?: boolean
  priority?: boolean
  className?: string
}

// The source artwork (1056 × 935) is cropped around the figure in the centre of the frame
// so the mark fills a circular seal without showing the artwork's white margins.
export function BrandSeal({ size, spin = false, priority = false, className }: BrandSealProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'brand-seal relative block aspect-square shrink-0 overflow-hidden rounded-full',
        spin && 'brand-seal-spin',
        className,
      )}
      style={size ? { width: size, height: size } : undefined}
    >
      <Image
        src="/brand/ormic-logo.png"
        alt=""
        width={1056}
        height={935}
        preload={priority}
        loading={priority ? 'eager' : undefined}
        fetchPriority={priority ? 'high' : undefined}
        draggable={false}
        sizes="(min-width: 640px) 360px, 60vw"
        className="absolute left-[-29.4%] top-[-14.8%] h-auto w-[140%] max-w-none select-none"
      />
    </span>
  )
}
