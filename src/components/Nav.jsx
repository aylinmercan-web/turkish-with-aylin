import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { currentPath } from '../utils/path'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#lessons', label: 'Lessons' },
  { href: '/#book', label: 'My Books' },
  { href: '/#guides', label: 'Free Resources' },
  { href: '/blog', label: 'Blog' },
  { href: '/membership', label: 'Membership' },
  { href: '/#booking', label: 'Book a Lesson' },
]

const isHome = () => currentPath() === '/'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const path = currentPath()

  const handleClick = (e, href) => {
    setOpen(false)
    if (!href.startsWith('/#') || !isHome()) return
    e.preventDefault()
    document.querySelector(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }

  const linkStyle = (href) => {
    const active = (href === '/blog' && path.startsWith('/blog')) || (href === '/membership' && path === '/membership')
    if (href === '/#booking')
      return 'whitespace-nowrap rounded-full bg-[#F3DFA2] px-4 py-1.5 text-sm font-semibold text-[#0B3D45] shadow-sm hover:bg-[#F7E8BC] transition-colors'
    if (href === '/membership')
      return `whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${active ? 'border-[#F3DFA2] border-2 bg-[#F3DFA2]/15 text-[#F3DFA2]' : 'border-[#F3DFA2]/60 text-[#F3DFA2] hover:bg-[#F3DFA2]/10'}`
    return `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${active ? 'border-[#F3DFA2] bg-white/15 text-white' : 'border-white/15 text-white/85 hover:border-white/40 hover:text-white'}`
  }

  return (
    <div className="sticky top-0 z-40 bg-hero shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            setOpen(false)
            if (!isHome()) return
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="mr-auto flex items-center gap-2 text-white font-bold text-lg"
        >
          <span className="flex flex-col whitespace-nowrap">
            <span className="font-serif font-medium text-[1.35rem] leading-none tracking-[-0.01em]">
              Turkish with <em lang="tr" className="font-serif font-normal italic text-[#F3DFA2]">Aylin</em>
            </span>
            <span className="mt-1.5 border-t border-[#F3DFA2]/50 pt-1 text-[10px] font-medium tracking-[0.2em] text-white/75">
              Real Turkish. Real Progress.
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1.5">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)} className={linkStyle(l.href)}>
              {l.label}
            </a>
          ))}
        </div>

        <ThemeToggle />

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-deep transition-colors"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden max-w-5xl mx-auto px-6 pb-5 flex flex-wrap items-center gap-x-2 gap-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)} className={linkStyle(l.href)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
