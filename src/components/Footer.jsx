import { site } from '../config'
import TurkishFlag from './TurkishFlag'
import { legalPages } from '../data/legal'

function FooterLinks() {
  return (
    <>
      {site.email && (
        <a href={`mailto:${site.email}`} className="hover:text-brand underline">
          {site.email}
        </a>
      )}
      {site.italki && (
        <a href={site.italki} target="_blank" rel="noreferrer" aria-label="italki" title="italki" className="inline-flex items-center hover:opacity-80">
          <img src="/italki.png" alt="" width="24" height="24" className="h-6 w-6" />
        </a>
      )}
      {site.youtube && (
        <a href={site.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube" className="inline-flex items-center hover:opacity-80">
          <svg viewBox="0 0 28 20" className="h-5 w-7" aria-hidden="true">
            <rect width="28" height="20" rx="5" fill="#FF0000" />
            <path d="M11 5.5v9l8-4.5z" fill="#fff" />
          </svg>
        </a>
      )}
    </>
  )
}

export default function Footer() {
  return (
    <footer className="px-6 pt-8 pb-28 md:pb-8 border-t border-line text-sm text-muted">
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <span className="inline-flex items-center gap-2">
          <TurkishFlag className="h-3 w-[18px] rounded-[2px]" />
          <span className="font-serif text-ink">Turkish with <span className="font-script text-[1.6em] leading-none">Aylin</span></span>
          · Turkish lessons and learning resources
        </span>
        <FooterLinks />
      </div>
      <nav aria-label="Legal" className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        <a href="/turkish-for-companies" className="hover:text-brand underline">
          For Companies
        </a>
        {legalPages.map((p) => (
          <a key={p.path} href={p.path} className="hover:text-brand underline">
            {p.label}
          </a>
        ))}
      </nav>
      <p className="mt-2 text-center text-xs">© {new Date().getFullYear()} Turkish with Aylin. All rights reserved.</p>
    </footer>
  )
}
