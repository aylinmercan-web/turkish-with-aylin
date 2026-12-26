import { site } from '../config'
import WhatsAppIcon from './WhatsAppIcon'
import TrialBanner from './TrialBanner'
import PrivatePrices from './PrivatePrices'

const focuses = [
  { title: 'General Turkish', text: 'Grammar and all four skills, in balance' },
  { title: 'Conversational Turkish', text: 'Topic-based free talk, no grammar, all speaking' },
  { title: 'Exam Turkish', text: 'Preparation for TYS and TÖMER' },
  { title: 'Turkish for kids', text: 'Fun 30-minute lessons for kids (7+) and teens' },
]

const features = [
  'Lessons planned around your goals',
  'All levels, beginner to advanced',
  '30 or 60-minute lessons',
  'All materials included',
  'Homework and feedback',
]

export default function PrivateLessons() {
  const toForm = (e) => {
    e.preventDefault()
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="lessons" className="px-6 pb-16 md:pb-20">
      <TrialBanner className="-mx-6 mb-16 md:mb-20" />
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-2 text-center">1-to-1 Lessons</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">
          Private online lessons for adults and young learners. We work on what you need, at your own pace.
        </p>

        <div className="bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:items-center md:gap-10">
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 flex-1">
            <ul className="space-y-3">
              {focuses.map((f) => (
                <li key={f.title}>
                  <p className="font-serif text-lg font-medium text-ink leading-tight">{f.title}</p>
                  <p className="text-sm text-muted">{f.text}</p>
                </li>
              ))}
            </ul>
            <ul className="space-y-3 sm:border-l border-line sm:pl-8">
              {features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-ink">
                  <span className="text-brand font-bold">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 md:mt-0 flex flex-col gap-3 md:w-56 flex-shrink-0">
            <PrivatePrices />
            <a href="#booking" onClick={toForm} className="btn-primary">
              Book a 1-to-1 lesson
            </a>
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Merhaba Aylin! I'd like to ask about 1-to-1 lessons.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-brand hover:bg-soft transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
