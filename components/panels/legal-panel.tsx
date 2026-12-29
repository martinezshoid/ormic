import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '@/lib/content'

type LegalSection = { title: string; body: string }

function LegalPanel({ intro, sections }: { intro: string; sections: ReadonlyArray<LegalSection> }) {
  return (
    <div className="flex flex-col gap-7">
      <p className="text-[16px] leading-relaxed text-prose">{intro}</p>

      <div className="flex flex-col">
        {sections.map((section, index) => (
          <section
            key={section.title}
            className={index === 0 ? 'pb-5' : 'border-t border-line py-5'}
          >
            <h3 className="font-serif text-[19px] font-medium leading-snug text-ink">
              {section.title}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-soft">{section.body}</p>
          </section>
        ))}
      </div>

      <p className="meta-label">Last updated · December 2026</p>
    </div>
  )
}

export function PrivacyPanel() {
  return (
    <LegalPanel
      intro="Ormic is built to need very little from you. This policy explains what that means in practice."
      sections={PRIVACY_SECTIONS}
    />
  )
}

export function TermsPanel() {
  return (
    <LegalPanel
      intro="These terms cover your use of this site, the Ormic agent, and the contracts that store its weights on Base."
      sections={TERMS_SECTIONS}
    />
  )
}
