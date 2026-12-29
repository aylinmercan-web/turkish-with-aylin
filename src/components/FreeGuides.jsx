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
    more: { href: '/books', text: 'See the full book: 500 verbs →' },
  },
]

export default function FreeGuides() {
  return (
    <section id="guides" className="px-6 py-16 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title mb-2 text-center">Free Guides</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">
          Practical Turkish you can use today.
        </p>
        <div className="space-y-6">
          {guides.map((g) => (
            <GuideCard key={g.id} guide={g} />
          ))}
        </div>
      </div>
    </section>
  )
}
