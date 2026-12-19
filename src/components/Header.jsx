import profilFoto from '../assets/profil.jpeg'

const stats = [
  { value: '10+', label: 'Years Teaching' },
  { value: '6,000+', label: 'Online Lessons' },
  { value: '2', label: 'Published Books' },
]

function scrollTo(e, href) {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Header() {
  return (
    <header className="bg-hero flex items-center md:min-h-[78svh] bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08),transparent_60%)]">
      <div className="w-full max-w-6xl mx-auto px-6 py-12 md:py-14 flex flex-col-reverse md:flex-row md:items-center gap-12 md:gap-16">
        <div className="flex-1 text-center md:text-left">
          <p className="hero-up text-[11px] md:text-xs font-semibold tracking-[0.14em] md:tracking-[0.22em] uppercase text-[#F3DFA2] mb-5">
            Turkish teacher &amp; communication coach
          </p>

          <h1 style={{ animationDelay: '150ms' }} className="hero-up font-serif font-medium text-white text-[2.4rem] md:text-5xl lg:text-[3.6rem] leading-[1.05] tracking-[-0.015em] mb-6">
            Speak Turkish.
            <br />
            <span className="md:whitespace-nowrap">Connect with <em className="font-serif font-normal italic text-[#F3DFA2]">confidence.</em></span>
          </h1>

          <p style={{ animationDelay: '300ms' }} className="hero-up text-white/85 text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0 mb-9">
            Personalized Turkish lessons designed to help you communicate naturally, confidently, and fluently.
          </p>

          <div style={{ animationDelay: '450ms' }} className="hero-up flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-12">
            <a
              href="#booking"
              onClick={(e) => scrollTo(e, '#booking')}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F3DFA2] px-6 py-3.5 text-base font-semibold text-[#0B3D36] shadow-lg hover:bg-[#F7E8BC] transition-colors"
            >
              Book a Lesson <span aria-hidden="true">→</span>
            </a>
            <a
              href="#about"
              onClick={(e) => scrollTo(e, '#about')}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-[#F3DFA2]/70 px-6 py-3.5 text-base font-medium text-white hover:bg-white/10 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#F3DFA2]" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
              Watch My Introduction
            </a>
          </div>

          <dl style={{ animationDelay: '600ms' }} className="hero-up grid grid-cols-3 text-left border-t border-white/20 pt-6 max-w-xl mx-auto md:mx-0">
            {stats.map((s, i) => (
              <div key={s.label} className={i > 0 ? 'border-l border-white/20 pl-3 md:pl-7' : 'pr-3'}>
                <dd className="font-serif font-medium text-white text-lg sm:text-xl md:text-[1.7rem] leading-tight whitespace-nowrap">{s.value}</dd>
                <dt className="text-xs md:text-sm text-white/65 mt-1">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div style={{ animationDelay: '200ms' }} className="hero-up w-full max-w-[215px] md:max-w-[330px] lg:max-w-[390px] mx-auto md:mx-0 flex-shrink-0">
          <div className="rounded-t-full rounded-b-md p-[3px] bg-[#F3DFA2]/80 shadow-2xl">
            <img
              src={profilFoto}
              alt="Aylin Mercan"
              className="w-full aspect-[4/5] object-cover object-top rounded-t-full rounded-b-[5px]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
