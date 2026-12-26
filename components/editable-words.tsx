'use client'

import { useRef } from 'react'

type EditableWordsProps = {
  defaultValue: string
  label?: string
}

export function EditableWords({ defaultValue, label = 'Editable words' }: EditableWordsProps) {
  const fieldRef = useRef<HTMLSpanElement>(null)

  function handleKeyDown(event: React.KeyboardEvent<HTMLSpanElement>) {
    // Enter confirms IME composition for CJK input, so only finish when not composing.
    if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) {
      event.preventDefault()
      fieldRef.current?.blur()
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLSpanElement>) {
    event.preventDefault()
    const text = event.clipboardData.getData('text/plain')
    if (!text) return
    document.execCommand('insertText', false, text)
  }

  return (
    <span
      ref={fieldRef}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-label={label}
      aria-multiline={false}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      className="editable"
    >
      {defaultValue}
    </span>
  )
}
