'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ORMIC_CA, X_URL } from '@/lib/content'

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Clipboard access can be denied in embedded frames; fall back to a selection copy.
    }
  }

  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  field.remove()
  return ok
}

export function OrmicPanel() {
  const [copied, setCopied] = useState(false)
  const resetRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetRef.current) window.clearTimeout(resetRef.current)
    }
  }, [])

  const handleCopy = async () => {
    const ok = await copyText(ORMIC_CA)
    if (!ok) return
    setCopied(true)
    if (resetRef.current) window.clearTimeout(resetRef.current)
    resetRef.current = window.setTimeout(() => setCopied(false), 1900)
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-[16px] leading-relaxed text-prose">
        $ORMIC is the token that funds the library: the permanent storage of each new model on Base,
        and the agent’s growth once a model lands.
      </p>

      <div className="rounded-[10px] border border-line bg-sink px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <p className="meta-label">Contract address</p>
          <button
            type="button"
            className="copy-button"
            data-copied={copied ? 'true' : 'false'}
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Copy className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
            )}
            <span aria-hidden="true">{copied ? 'Copied' : 'Copy'}</span>
            <span className="sr-only">
              {copied ? 'Contract address copied.' : 'Copy contract address.'}
            </span>
          </button>
        </div>
        <p className="mt-3 break-all font-mono text-[12px] leading-relaxed tracking-[-0.01em] text-ink">
          <span className="select-none text-soft">CA:{' '}</span>
          {ORMIC_CA}
        </p>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? 'Contract address copied to clipboard.' : ''}
        </span>
      </div>

      <p className="text-[15px] leading-relaxed text-soft">
        This is the only official $ORMIC contract address. Compare the full string before trading.{' '}
        <a
          href={X_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-ink"
        >
          Follow updates on X
        </a>
      </p>
    </div>
  )
}
