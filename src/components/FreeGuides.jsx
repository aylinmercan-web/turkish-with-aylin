import expatsCover from '../assets/guide-expats-cover.jpg'
import caseCover from '../assets/hangi-durum-eki-cover.jpg'
import businessCover from '../assets/guide-business-cover.jpg'
import GuideCard from './GuideCard'

const guides = [
  {
    id: 'expats',
    title: 'Survival Turkish for Expats',
    label: 'Free PDF · A1 · 21 pages',
    cover: expatsCover,
    width: 560,
    height: 794,
    file: '/guides/survival-turkish-for-expats.pdf',
    text: '78 everyday phrases for life in Turkey: neighbours, the pazar, deliveries, paperwork, the pharmacy and getting around. With short conversations and culture notes.',
  },
  {
    id: 'business',
    title: 'Business Turkish for Professionals',
    label: 'Free PDF · B1–B2 · 10 pages',
    cover: businessCover,
    width: 560,
    height: 792,
    file: '/guides/business-turkish-for-professionals.pdf',
    text: '20 essential phrases for meetings, negotiations, project updates and professional emails. With real workplace dialogues, exercises and an answer key.',
  },
  {
    id: 'case',
    title: 'Hangi Durum Eki?',
    titleLang: 'tr',
    label: 'Free sample · All levels · 22 pages',
    cover: caseCover,
    width: 636,
    height: 900,
    file: '/hangi-durum-eki-ornek.pdf',
    text: '30 Turkish verbs and the case they take, with everyday examples and 30 exercises. A free taste of my grammar book.',
    more: { href: '#book', text: 'See the full book: 500 verbs →' },
  },
]

function LevelTestCard() {
  return (
    <a
      href="/level-test"
      className="group block bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:gap-8 md:items-center hover:border-primary transition-colors"
    >
      <div className="w-40 md:w-48 aspect-[3/4] mx-auto md:mx-0 rounded-lg bg-paper shadow-lg flex-shrink-0 mb-6 md:mb-0 p-4 flex flex-col text-deep">
        <div className="flex justify-between border-b border-deep/15 pb-1.5 text-[7px] font-semibold tracking-[0.15em] uppercase text-deep/60">
          <span>Turkish with Aylin</span>
          <span>Free test</span>
        </div>
        <p className="mt-3 font-serif text-[1.35rem] leading-[1.05]">
          What's my
          <br />
          <em className="italic text-clay">level?</em>
        </p>
        <div className="mt-auto flex items-end justify-between gap-1.5 h-[42%]">
          {['A1', 'A2', 'B1', 'B2', 'C1'].map((l, i) => (
            <div key={l} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-full rounded-t-sm ${i === 4 ? 'bg-gold' : 'bg-petrol'}`} style={{ height: `${28 + i * 16}px`, opacity: 0.55 + i * 0.1 }} />
              <span className="text-[8px] font-semibold">{l}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-deep/15 pt-1.5 text-[7px] font-semibold tracking-[0.15em] uppercase text-deep/60 text-center">
          30 questions · 15 min
        </p>
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-brand mb-1">Free test · 30 questions · 15 minutes</p>
        <h3 className="text-xl md:text-2xl font-medium text-ink mb-2">What's my Turkish level?</h3>
        <p className="text-sm text-muted mb-5">
          Grammar, vocabulary and reading from A1 to C1. You see your level as soon as you finish, with tips on what to
          work on next.
        </p>
        <span className="btn-primary px-6">Start the level test →</span>
      </div>
    </a>
  )
}

export default function FreeGuides() {
  return (
    <section id="guides" className="px-6 py-16 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title mb-2 text-center">Free Guides</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">
          Practical Turkish you can use today, and a quick test to find your level.
        </p>
        <div className="space-y-6">
          {guides.map((g) => (
            <GuideCard key={g.id} guide={g} />
          ))}
          <LevelTestCard />
        </div>
      </div>
    </section>
  )
}
