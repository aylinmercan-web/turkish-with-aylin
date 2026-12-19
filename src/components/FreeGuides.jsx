import { useState } from 'react'
import expatsCover from '../assets/guide-expats-cover.jpg'
import caseCover from '../assets/hangi-durum-eki-cover.jpg'
import { sendForm } from '../api/axiosInstance'
import { subscribeWordOfTheDay } from '../api/newsletter'

const guides = [
  {
    id: 'expats',
    title: 'Survival Turkish for Expats',
    label: 'Free PDF · A1 · 21 pages',
    cover: expatsCover,
    file: '/guides/survival-turkish-for-expats.pdf',
    text: '78 everyday phrases for life in Turkey: neighbours, the pazar, deliveries, paperwork, the pharmacy and getting around. With short conversations and culture notes.',
  },
  {
    id: 'case',
    title: 'Hangi Durum Eki?',
    titleLang: 'tr',
    label: 'Free sample · All levels · 22 pages',
    cover: caseCover,
    file: '/hangi-durum-eki-ornek.pdf',
    text: '30 Turkish verbs and the case they take, with everyday examples and 30 exercises. A free taste of my grammar book.',
    more: { href: '#book', text: 'See the full book: 500 verbs →' },
  },
]

const validEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

function GuideCard({ guide }) {
  const [email, setEmail] = useState('')
  const [news, setNews] = useState(false)
  const [status, setStatus] = useState('idle')

  const download = () => {
    const a = document.createElement('a')
    a.href = guide.file
    a.download = ''
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validEmail(email)) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      await sendForm(`Free guide: ${guide.title}`, {
        email,
        Guide: guide.title,
        Newsletter: news ? 'Yes' : 'No',
      })
      if (news) await subscribeWordOfTheDay(email)
    } catch {
      setStatus('idle')
    }
    download()
    setStatus('done')
  }

  return (
    <div className="bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:gap-8 md:items-center">
      <img
        src={guide.cover}
        alt={`${guide.title} cover`}
        loading="lazy"
        className="w-40 md:w-48 mx-auto md:mx-0 rounded-lg shadow-lg flex-shrink-0 mb-6 md:mb-0"
      />
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-brand mb-1">
          {guide.label}
        </p>
        <h3 lang={guide.titleLang} className="text-xl md:text-2xl font-bold text-ink mb-2">{guide.title}</h3>
        <p className="text-sm text-muted mb-5">
          {guide.text}
          {guide.more && (
            <>
              {' '}
              <a href={guide.more.href} className="font-semibold text-brand underline underline-offset-4 hover:no-underline">
                {guide.more.text}
              </a>
            </>
          )}
        </p>

        {status === 'done' ? (
          <p className="text-sm font-semibold text-brand">
            Thank you! Your download has started. If it didn't,{' '}
            <a href={guide.file} download className="font-semibold underline">
              click here
            </a>
            .
            {news && (
              <span className="block mt-1 text-muted">
                To get the Word of the Day, please confirm the email I've just sent you. Can't find it? Check your spam
                or promotions folder.
              </span>
            )}
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="max-w-md">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setStatus('idle')
                }}
                placeholder="you@example.com"
                aria-label="Email"
                className="field-input"
              />
              <button type="submit" disabled={status === 'sending'} className="btn-primary whitespace-nowrap disabled:opacity-60">
                Get the free PDF
              </button>
            </div>
            {status === 'invalid' && <p className="field-error">Please enter a valid email address.</p>}
            <label className="mt-3 flex gap-2 items-start text-xs text-muted cursor-pointer">
              <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} className="mt-0.5 accent-primary" />
              <span>
                Yes, send me the free Turkish Word of the Day email, and tell me about new free guides. Unsubscribe at any
                time.
              </span>
            </label>
          </form>
        )}
      </div>
    </div>
  )
}

function LevelTestCard() {
  return (
    <a
      href="/level-test"
      className="group block bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:gap-8 md:items-center hover:border-primary transition-colors"
    >
      <div className="w-40 md:w-48 aspect-[3/4] mx-auto md:mx-0 rounded-lg bg-[#FBF6E8] shadow-lg flex-shrink-0 mb-6 md:mb-0 p-4 flex flex-col text-[#0B3D45]">
        <div className="flex justify-between border-b border-[#0B3D45]/15 pb-1.5 text-[7px] font-semibold tracking-[0.15em] uppercase text-[#0B3D45]/60">
          <span>Turkish with Aylin</span>
          <span>Free test</span>
        </div>
        <p className="mt-3 font-serif text-[1.35rem] leading-[1.05]">
          What's my
          <br />
          <em className="italic text-[#B5563E]">level?</em>
        </p>
        <div className="mt-auto flex items-end justify-between gap-1.5 h-[42%]">
          {['A1', 'A2', 'B1', 'B2', 'C1'].map((l, i) => (
            <div key={l} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-full rounded-t-sm ${i === 4 ? 'bg-[#C9A24A]' : 'bg-[#0B5563]'}`} style={{ height: `${28 + i * 16}px`, opacity: 0.55 + i * 0.1 }} />
              <span className="text-[8px] font-semibold">{l}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-[#0B3D45]/15 pt-1.5 text-[7px] font-semibold tracking-[0.15em] uppercase text-[#0B3D45]/60 text-center">
          30 questions · 15 min
        </p>
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-brand mb-1">Free test · 30 questions · 15 minutes</p>
        <h3 className="text-xl md:text-2xl font-bold text-ink mb-2">What's my Turkish level?</h3>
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
