'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type CodeBlockProps = {
  code: string
  caption: string
}

export function CodeBlock({ code, caption }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure className="mt-8 overflow-hidden rounded-[10px] border border-line bg-sink">
      <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 pl-4 pr-2.5 sm:pl-5">
        <figcaption className="meta-label text-[10px] tracking-[0.16em]">{caption}</figcaption>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-2.5 py-1.5 text-[13px] text-soft transition-colors duration-200 hover:border-line hover:text-ink"
        >
          {copied ? (
            <Check className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? 'Code copied to clipboard' : ''}
        </span>
      </div>

      <pre className="overflow-x-auto px-4 py-4 text-[12.5px] leading-[1.7] text-prose sm:px-5 sm:text-[13px]">
        <code className="font-mono">{code}</code>
      </pre>
    </figure>
  )
}
