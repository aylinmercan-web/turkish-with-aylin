import SuffixNote from './SuffixNote'

function Asterisk({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function Spiral({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 20c0-2 2-3 3.5-2s2 4-.5 5.5-6 .5-7-3 1.5-8 6-8.5 9 2.5 9.5 7-3 10-8.5 10.5S11 27 10.5 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function SoundFamiliar() {
  return (
    <section className="notebook relative overflow-hidden px-6 py-16 md:py-20">
      <Asterisk className="doodle-float absolute top-10 right-[8%] h-7 w-7 text-primary/50" />
      <Spiral className="doodle-float absolute bottom-10 left-[6%] md:left-[10%] h-12 w-12 text-primary/40 [animation-delay:-3s]" />
      <Asterisk className="doodle-float absolute top-16 left-[12%] h-5 w-5 text-primary/40 [animation-delay:-1.5s]" />
      <Asterisk className="doodle-float absolute bottom-16 right-[14%] h-6 w-6 text-primary/45 [animation-delay:-4s]" />
      <Spiral className="doodle-float absolute top-1/2 right-[4%] h-9 w-9 text-primary/35 [animation-delay:-2s]" />

      <div className="max-w-5xl mx-auto md:pl-16 flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
        <div className="flex-1">
          <p className="font-hand text-3xl text-primary mb-2">Does this sound familiar?</p>
          <h2 className="font-serif font-medium text-4xl md:text-5xl text-ink leading-tight mb-3">"Yavaş yavaş, lütfen!"</h2>
          <p className="text-lg text-ink mb-6">If you've said this more than once, you're in the right place.</p>

          <div className="space-y-4 text-ink/85 leading-relaxed max-w-xl">
            <p>You've done months of Duolingo. You know the words, you know the rules.</p>
            <p>But when a real Turk speaks, everyone suddenly talks at 200 km/h.</p>
            <p>
              You build the perfect sentence in your head, add three suffixes, check them twice, and by the time you're
              ready, the conversation has moved on.
            </p>
            <p>
              And every Turk you meet says "Türkçen çok iyi!" after two words. You know that's not quite true.{' '}
              <span className="font-hand text-2xl text-primary">Yet.</span>
            </p>
          </div>

          <p className="mt-7 text-lg font-semibold text-ink">Let's get you from "Türkçen çok iyi!" to actually chatting.</p>
        </div>

        <div className="flex justify-center md:w-[360px]">
          <SuffixNote />
        </div>
      </div>
    </section>
  )
}
