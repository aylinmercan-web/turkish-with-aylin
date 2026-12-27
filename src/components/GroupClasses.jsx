import { site } from '../config'
import WhatsAppIcon from './WhatsAppIcon'
import ExamPrepGroup from './ExamPrepGroup'
import PriceTag from './PriceTag'
import CompaniesTeaser from './companies/CompaniesTeaser'

const groups = [
  {
    level: 'A1',
    title: 'Beginners',
    text: 'Start from zero: greetings, numbers, everyday phrases and the basics of Turkish grammar, step by step.',
    info: ['Live on Zoom', '4–12 students', 'Weekday evening or weekend options', 'Twice a week × 2 hours (4 hours a week)', '4 months', 'Lesson materials included'],
    price: '$99',
    note: 'per month · 16 hours',
    start: 'January 2027',
    minNote: 'The course will start once a minimum of 4 students have enrolled.',
  },
  {
    level: 'A2',
    title: 'Elementary',
    text: 'Build on the basics: talk about your day, your plans and your past, and handle everyday situations in Turkish.',
    info: ['Live on Zoom', '4–12 students', 'Weekday evening or weekend options', 'Twice a week × 2 hours (4 hours a week)', '4 months', 'Lesson materials included'],
    price: '$99',
    note: 'per month · 16 hours',
    start: 'January 2027',
    minNote: 'The course will start once a minimum of 4 students have enrolled.',
  },
  {
    level: 'B1–B2',
    title: 'Conversation Club',
    text: 'Speaking and listening only: real-life topics, discussions and role plays to help you speak fluently and confidently.',
    info: ['Live on Zoom', '4–8 students', 'Once a week × 90 min', 'Join anytime, no end date'],
    price: '$60',
    note: 'per month · 6 hours',
    start: 'January 2027',
    minNote: 'The club will start once a minimum of 4 students have joined.',
  },
]

function whatsappLink(level, start) {
  const text = start
    ? `Merhaba Aylin! I'd like to join the new ${level} group starting ${start}. Could you send me the details?`
    : `Merhaba Aylin! I'm interested in the ${level} group class. Could you send me the details?`
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export default function GroupClasses() {
  const toForm = (e) => {
    e.preventDefault()
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="groups" className="px-6 py-16 md:py-20 bg-mint">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title mb-2 text-center">Group Classes</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">
          Learn together with other students in small groups. A fun way to practise more and keep motivated.
        </p>

        <div className="grid md:grid-cols-3 gap-x-6 gap-y-16 pt-10">
          {groups.map((g) => (
            <div key={g.level} className="relative bg-card rounded-2xl border border-line p-6 shadow-sm flex flex-col">
              <PriceTag price={g.price} note={g.note} />
              <div className="flex flex-col items-start gap-2 mb-3">
                <span className="whitespace-nowrap rounded-lg bg-accent px-3 py-1 text-sm font-extrabold text-deep">{g.level}</span>
                {g.start && (
                  <span className="whitespace-nowrap rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                    New group · {g.start}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-medium text-ink mb-2">{g.title}</h3>
              <p className="text-sm text-ink leading-relaxed mb-4 flex-1">{g.text}</p>
              <ul className="text-xs font-semibold text-brand mb-4 space-y-1">
                {g.info.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              {g.minNote && <p className="text-xs text-muted mb-3">{g.minNote}</p>}
              {site.whatsapp && (
                <a
                  href={whatsappLink(g.level, g.start)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {g.start ? 'Reserve your place' : 'Ask about this class'}
                </a>
              )}
            </div>
          ))}
        </div>

        <ExamPrepGroup showLink />

        <p className="text-sm text-muted text-center mt-8">
          Prefer email?{' '}
          <a href="#booking" onClick={toForm} className="text-brand font-semibold underline">
            Use the form
          </a>{' '}
          and choose "Group class".
        </p>

        <CompaniesTeaser />
      </div>
    </section>
  )
}
