import { useState } from 'react'
import portre from '../assets/portre.webp'
import VideoModal from './VideoModal'

const stats = [
  { value: '10+', label: 'Years Teaching' },
  { value: '6,000+', label: 'Lessons Taught' },
  { value: '400+', label: 'Students Taught' },
  { value: '2', label: 'Published Books' },
]

export default function Header() {
  const [showVideo, setShowVideo] = useState(false)

  return (
    <header className="relative overflow-hidden bg-hero flex items-center md:min-h-[78svh] bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08),transparent_60%)]">
      <div className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-14 flex flex-col-reverse md:flex-row md:items-center gap-12 md:gap-16">
        <div className="flex-1 text-center md:text-left">
          <p className="hero-up text-[11px] md:text-xs font-semibold tracking-[0.14em] md:tracking-[0.22em] uppercase text-accent mb-5">
            Turkish teacher &amp; communication coach
          </p>

          <h1 style={{ animationDelay: '150ms' }} className="hero-up font-serif font-medium text-white text-[2.4rem] md:text-5xl lg:text-[3.6rem] leading-[1.05] tracking-[-0.015em] mb-6">
            Speak Turkish.
            <br />
            <span className="md:whitespace-nowrap">Connect with <em className="font-serif font-normal italic text-accent">confidence.</em></span>
          </h1>

          <p style={{ animationDelay: '300ms' }} className="hero-up text-white/85 text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0 mb-9">
            Personalized Turkish lessons designed to help you communicate naturally, confidently, and fluently.
          </p>

          <div style={{ animationDelay: '450ms' }} className="hero-up flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-12">
            <a
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-deep shadow-lg hover:bg-accent-light transition-colors"
            >
              Book a Lesson <span aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              onClick={() => setShowVideo(true)}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-accent/70 px-6 py-3.5 text-base font-medium text-white hover:bg-white/10 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-accent" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
              Watch My Introduction
            </button>
          </div>

          <dl style={{ animationDelay: '600ms' }} className="hero-up grid grid-cols-4 text-left border-t border-white/20 pt-6 max-w-2xl mx-auto md:mx-0">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? 'border-l border-white/20 pl-3 md:pl-7' : 'pr-3'}>
                <dd className="font-serif font-medium text-white text-lg sm:text-xl md:text-[1.7rem] leading-tight whitespace-nowrap">{s.value}</dd>
                <dt className="text-xs md:text-sm text-white/65 mt-1">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:hidden">
          <img src={portre} alt="Aylin Mercan" className="hero-portrait w-[260px] mx-auto -mb-12" loading="eager" />
        </div>
      </div>
      <img src={portre} alt="" aria-hidden="true" className="hero-portrait hidden md:block absolute right-[3%] bottom-0 h-[92%] w-auto" loading="eager" />
      {showVideo && <VideoModal onClose={() => setShowVideo(false)} />}
    </header>
  )
}
