import { useEffect, useRef, useState } from 'react'
import testimonials from '../data/testimonials.json'
import { site } from '../config'

const palettes = [
  { border: 'border-t-primary', avatar: 'bg-primary', avatarText: 'text-white' },
  { border: 'border-t-accent', avatar: 'bg-accent', avatarText: 'text-deep' },
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return
    setArmed(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const card = track.firstElementChild
    if (!card) return
    setActive(Math.round(track.scrollLeft / (card.offsetWidth + 16)))
  }

  const goTo = (i) => {
    const track = trackRef.current
    const card = track?.children[i]
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} id="testimonials" className="px-6 py-16 md:py-20 bg-soft">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title mb-10 text-center">What My Students Say</h2>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0"
        >
          {testimonials.map((item, i) => {
            const palette = palettes[i % palettes.length]
            const hidden = armed && !visible
            return (
              <blockquote
                key={item.id}
                style={{ transitionDelay: armed ? `${i * 140}ms` : '0ms' }}
                className={`relative w-[85%] flex-shrink-0 snap-start sm:w-auto bg-card rounded-2xl border-t-4 ${palette.border} border border-line p-6 shadow-sm hover:shadow-lg transition-all duration-700 ease-out ${hidden ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}
              >
                <span className="absolute top-4 right-5 text-5xl font-serif text-line select-none leading-none">&rdquo;</span>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`h-10 w-10 rounded-full ${palette.avatar} ${palette.avatarText} font-bold flex items-center justify-center flex-shrink-0`}>
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-ink text-sm">{item.name}</p>
                    <p className="text-xs text-muted">{item.lessons}</p>
                  </div>
                </div>
                <p className="text-ink leading-relaxed text-sm relative">{item.text}</p>
              </blockquote>
            )
          })}
        </div>

        <div className="mt-5 flex justify-center gap-2 sm:hidden">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Review ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-primary' : 'w-2 bg-line'}`}
            />
          ))}
        </div>

        <p className="text-xs text-muted text-center mt-6">
          Real reviews from my students on italki.
          {site.italki && (
            <>
              {' '}
              <a href={site.italki} target="_blank" rel="noreferrer" className="text-brand font-semibold underline">
                See all reviews
              </a>
            </>
          )}
        </p>
      </div>
    </section>
  )
}
