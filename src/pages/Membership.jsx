import { useEffect, useState } from 'react'
import { setPageMeta } from '../utils/meta'
import { sendForm } from '../api/axiosInstance'

export const membershipMeta = {
  title: 'Turkish with Aylin+ (Plus): Weekly Turkish Video Lessons | Membership',
  description:
    'Turkish with Aylin Plus: a short Turkish video lesson and an interactive listening every week, one free Conversation Club session a month and 10% off private lessons. $8.99 a month.',
}

const included = [
  {
    icon: '🎬',
    title: 'A short video lesson every week',
    text: 'Just 6 to 8 minutes. Mostly grammar, explained simply with real examples, plus everyday Turkish and culture now and then.',
  },
  {
    icon: '🎧',
    title: 'Interactive listening, every week',
    text: 'Listen to a short Turkish text in my voice. Follow the highlighted sentences and tap any word to see its meaning.',
  },
  {
    icon: '💬',
    title: 'One free Conversation Club session a month',
    text: 'Join one of our Friday Conversation Club sessions for free every month. 90 minutes of real speaking practice.',
  },
  {
    icon: '🏷️',
    title: '10% off private lessons',
    text: 'On the lesson price, as long as you are a member.',
  },
  {
    icon: '🗂️',
    title: 'The full library',
    text: 'Every past video lesson and listening, from the first day you join.',
  },
]

const compare = [
  ['Blog readings', true, true],
  ['Practice games and conjugation', true, true],
  ['Free PDF guides', true, true],
  ['Short weekly video lesson', false, true],
  ['Weekly interactive listening', false, true],
  ['One free Conversation Club session a month', false, true],
  ['10% off private lessons', false, true],
  ['Full library', false, true],
]

const plans = [
  { name: 'Monthly', price: '$8.99', period: '/ month', note: 'Cancel any time.' },
  { name: 'Yearly', price: '$89', period: '/ year', note: 'About 2 months free.' },
]

const faq = [
  ['When does Turkish with Aylin+ open?', 'Very soon. Leave your email and you will be the first to know.'],
  ['What level do I need?', 'The lessons start from A1 and grow step by step. Every video and listening shows its level.'],
  [
    'How does the free Conversation Club session work?',
    'Every month you can join one Friday Conversation Club session (9 pm Istanbul time, 90 minutes) for free. Just tell me which Friday you would like to come.',
  ],
  ['Can I cancel?', 'Yes, any time, with one click. No questions asked.'],
]

const validEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validEmail(email)) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      await sendForm('Turkish with Aylin+: launch list', { email })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return <p className="text-center font-semibold text-green-700 dark:text-green-400">Thank you! I'll email you when Turkish with Aylin+ opens.</p>
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-md mx-auto">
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
          Notify me
        </button>
      </div>
      {status === 'invalid' && <p className="field-error">Please enter a valid email address.</p>}
      {status === 'error' && <p className="field-error">Something went wrong. Please try again.</p>}
    </form>
  )
}

export default function Membership() {
  useEffect(() => {
    setPageMeta(membershipMeta.title, membershipMeta.description)
  }, [])

  return (
    <main>
      <section className="px-6 pt-14 pb-12 md:pt-20 text-center">
        <span className="inline-block rounded-full bg-yellow-300 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gray-900 mb-5">
          Opening soon
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary mb-2">
          Turkish with Aylin<svg viewBox="0 0 10 10" aria-label="plus" className="ml-1 inline-block h-[0.7em] w-[0.7em] align-[0.02em] text-amber-400"><path d="M5 0.5v9M0.5 5h9" stroke="currentColor" strokeWidth="2.6" /></svg>
        </h1>
        <p className="text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-muted mb-6">More Turkish. More progress.</p>
        <p className="text-lg text-muted max-w-xl mx-auto mb-8">
          Learn Turkish with me every week: a short video lesson, an interactive listening in my voice, and one free
          Conversation Club session every month.
        </p>
        <Waitlist />
        <p className="text-xs text-muted mt-3">$8.99 a month or $89 a year. Leave your email and I'll tell you when it opens.</p>
      </section>

      <section className="px-6 py-12 bg-mint/40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8 text-center">What members get</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {included.map((i) => (
              <div key={i.title} className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <div className="text-3xl mb-2">{i.icon}</div>
                <h3 className="font-bold text-ink mb-1">{i.title}</h3>
                <p className="text-sm text-muted">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-2 text-center">Free and members</h2>
          <p className="text-muted text-center mb-8">The blog and the free guides stay free for everyone. Turkish with Aylin+ is for learning with me every week.</p>
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <div className="grid grid-cols-[1fr_5rem_5rem] bg-mint/60 px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand">
              <span />
              <span className="text-center">Free</span>
              <span className="text-center">Members</span>
            </div>
            {compare.map(([label, free, member]) => (
              <div key={label} className="grid grid-cols-[1fr_5rem_5rem] items-center border-t border-line px-5 py-3 text-sm text-ink">
                <span>{label}</span>
                <span className="text-center text-lg">{free ? '✓' : <span className="text-muted">–</span>}</span>
                <span className="text-center text-lg text-brand font-bold">{member ? '✓' : '–'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-mint/40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-8 text-center">Plans</h2>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl p-6 text-center shadow-sm ${
                  p.highlight ? 'border-2 border-red-600 bg-card' : 'border border-line bg-card'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                    Limited
                  </span>
                )}
                <h3 className="font-bold text-ink mb-2">{p.name}</h3>
                <p className="mb-2">
                  <span className="text-4xl font-extrabold text-ink">{p.price}</span>
                  <span className="text-muted"> {p.period}</span>
                </p>
                <p className="text-sm text-muted">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6 text-center">Questions</h2>
          <div className="space-y-3">
            {faq.map(([q, a]) => (
              <details key={q} className="rounded-xl border border-line bg-card px-5 py-4">
                <summary className="cursor-pointer font-semibold text-ink">{q}</summary>
                <p className="mt-2 text-sm text-muted">{a}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold text-ink mb-4">Be the first to know</h3>
            <Waitlist />
          </div>
        </div>
      </section>
    </main>
  )
}
