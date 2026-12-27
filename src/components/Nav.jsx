import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { currentPath } from '../utils/path'
import Logo from './Logo'
import LessonsMenu from './LessonsMenu'

const lessonLinks = [
  { href: '/#lessons', label: 'Private Lessons' },
  { href: '/#groups', label: 'Group Classes' },
  { href: '/tys-tomer-exam', label: 'TYS & TÖMER Exam' },
  { href: '/turkish-for-kids', label: 'Kids' },
]

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#lessons', label: 'Lessons', children: lessonLinks },
  { href: '/#book', label: 'Resources' },
  { href: '/blog', label: 'Blog' },
  { href: '/turkish-for-companies', label: 'For Companies' },
  { href: '/membership', label: 'Aylin+' },
  { href: '/#booking', label: 'Book a Lesson' },
]

const isHome = () => currentPath() === '/'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const barRef = useRef(null)

  useEffect(() => {
    const bar = barRef.current
    const keepSectionsBelowBar = () => {
      document.documentElement.style.scrollPaddingTop = `${bar.offsetHeight}px`
    }
    keepSectionsBelowBar()
    const observer = new ResizeObserver(keepSectionsBelowBar)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])
  const path = currentPath()

  const handleClick = (e, href) => {
    setOpen(false)
    if (!href.startsWith('/#') || !isHome()) return
    e.preventDefault()
    requestAnimationFrame(() => document.querySelector(href.slice(1))?.scrollIntoView({ behavior: 'smooth' }))
  }

  const linkStyle = (href) => {
    const active = (href === '/blog' && path.startsWith('/blog')) || (href === '/membership' && path === '/membership') || (href === '/turkish-for-companies' && path === '/turkish-for-companies') || ((href === '/tys-tomer-exam' || href === '/turkish-for-kids') && path === href)
    if (href === '/#booking')
      return 'whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-deep shadow-sm hover:bg-accent-light transition-colors'
    if (href === '/membership')
      return `whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${active ? 'border-accent border-2 bg-accent/15 text-accent' : 'border-accent/60 text-accent hover:bg-accent/10'}`
    return `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${active ? 'border-accent bg-white/15 text-white' : 'border-white/15 text-white/85 hover:border-white/40 hover:text-white'}`
  }

  return (
    <div className="sticky top-0 z-40 bg-hero shadow-sm">
      <nav ref={barRef} className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-2">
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
          <Logo />
        </a>

        <div className="hidden lg:flex items-center gap-1.5">
          {links.map((l) =>
            l.children ? (
              <LessonsMenu key={l.href} label={l.label} items={l.children} active={l.children.some((c) => c.href === path)} buttonClass={linkStyle(l.href)} onNavigate={handleClick} />
            ) : (
              <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)} className={linkStyle(l.href)}>
                {l.label}
              </a>
            ),
          )}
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
          {links.map((l) =>
            l.children ? (
              <div key={l.href} className="w-full">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">{l.label}</p>
                <div className="flex flex-wrap gap-2 border-b border-white/15 pb-3">
                  {l.children.map((c) => (
                    <a key={c.href} href={c.href} onClick={(e) => handleClick(e, c.href)} className={linkStyle(c.href)}>
                      {c.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={l.href} href={l.href} onClick={(e) => handleClick(e, l.href)} className={linkStyle(l.href)}>
                {l.label}
              </a>
            ),
          )}
        </div>
      )}
    </div>
  )
}
