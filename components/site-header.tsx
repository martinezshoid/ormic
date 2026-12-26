import { NAV_LINKS } from '@/lib/content'
import { OrmicMark } from './ormic-mark'

export function SiteHeader() {
  return (
    <header className="relative z-20 mx-auto w-full max-w-[1120px] px-[var(--gut)]">
      <div className="flex h-20 items-center justify-between sm:h-24">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 sm:gap-3"
          aria-label="Ormic — back to top"
        >
          <OrmicMark className="w-[34px] transition-transform duration-500 ease-out group-hover:-rotate-6 sm:w-[38px]" />
          <span className="font-serif text-[21px] font-medium leading-none tracking-[-0.015em] text-ink sm:text-[24px]">
            Ormic
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={'current' in link && link.current ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
