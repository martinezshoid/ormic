import type { ReactNode } from 'react'

type LetterSectionProps = {
  title: string
  children: ReactNode
}

export function LetterSection({ title, children }: LetterSectionProps) {
  return (
    <section>
      <h2 className="letter-section-title">
        <span aria-hidden="true" className="section-mark">
          *
        </span>
        {title}
      </h2>
      {children}
    </section>
  )
}
