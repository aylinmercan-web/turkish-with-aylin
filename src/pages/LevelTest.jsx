import { useEffect, useMemo, useState } from 'react'
import { setPageMeta } from '../utils/meta'
import { sendForm } from '../api/axiosInstance'
import { subscribeWordOfTheDay } from '../api/newsletter'
import { questions, levels, levelInfo, scoreTest } from '../data/levelTest'

export const levelTestMeta = {
  title: 'Free Turkish Level Test (A1–C1) | Turkish with Aylin',
  description:
    'Find your Turkish level in 15 minutes. 30 questions on grammar, vocabulary and reading, from A1 to C1, prepared by a qualified Turkish teacher. Free, with instant results.',
}

const shuffle = (list) => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const validEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

function Intro({ onStart }) {
  const facts = [
    ['30', 'questions'],
    ['15', 'minutes'],
    ['A1–C1', 'levels'],
  ]
  return (
    <div className="bg-card border border-line rounded-2xl shadow-sm p-6 md:p-10 text-center">
      <dl className="grid grid-cols-3 max-w-md mx-auto mb-8">
        {facts.map(([value, label], i) => (
          <div key={label} className={i > 0 ? 'border-l border-line' : ''}>
            <dd className="font-serif text-3xl md:text-4xl font-medium text-ink">{value}</dd>
            <dt className="text-sm text-muted mt-1">{label}</dt>
          </div>
        ))}
      </dl>
      <p className="text-ink leading-relaxed max-w-lg mx-auto mb-3">
        The questions start easy and get harder. Choose the answer you think is right; if you don't know, just make your
        best guess.
      </p>
      <p className="text-sm text-muted max-w-lg mx-auto mb-8">
        This test checks grammar, vocabulary and reading. Speaking is assessed in your lesson.
      </p>
      <button type="button" onClick={onStart} className="btn-primary px-8 py-3.5 text-base">
        Start the test →
      </button>
    </div>
  )
}

function Quiz({ order, onFinish }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [picked, setPicked] = useState(null)
  const q = questions[index]

  const choose = (option) => {
    if (picked) return
    setPicked(option)
    const next = { ...answers, [index]: option }
    setAnswers(next)
    setTimeout(() => {
      setPicked(null)
      if (index + 1 < questions.length) setIndex(index + 1)
      else onFinish(next)
    }, 280)
  }

  return (
    <div className="bg-card border border-line rounded-2xl shadow-sm p-6 md:p-10">
      <div className="flex items-center justify-between text-sm text-muted mb-3">
        <span>
          Question <b className="text-ink">{index + 1}</b> of {questions.length}
        </span>
        {index > 0 && (
          <button type="button" onClick={() => setIndex(index - 1)} className="font-semibold text-brand hover:underline">
            ← Back
          </button>
        )}
      </div>
      <div className="h-1.5 rounded-full bg-line overflow-hidden mb-10">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <p className="text-xs font-bold uppercase tracking-widest text-brand mb-3">Choose the correct answer</p>
      <p lang="tr" className="text-2xl md:text-3xl font-semibold text-ink leading-snug mb-8">
        {q.prompt}
      </p>

      <div className="grid sm:grid-cols-2 gap-3">
        {order[index].map((option) => {
          const selected = picked === option || (!picked && answers[index] === option)
          return (
            <button
              key={option}
              type="button"
              lang="tr"
              onClick={() => choose(option)}
              className={`rounded-xl border-2 px-5 py-4 text-left text-base md:text-lg font-medium transition-colors ${
                selected ? 'border-primary bg-primary text-white' : 'border-line bg-page text-ink hover:border-primary'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function EmailGate({ score, onDone }) {
  const [email, setEmail] = useState('')
  const [news, setNews] = useState(false)
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    if (!validEmail(email)) {
      setStatus('invalid')
      return
    }
    setStatus('sending')
    try {
      await sendForm(`Level test result: ${score.result} (${email})`, {
        email,
        Level: score.result,
        Score: `${score.total}/${questions.length}`,
        'By level': levels.map((l) => `${l} ${score.byLevel[l]}/6`).join(', '),
        Newsletter: news ? 'Yes' : 'No',
      })
      if (news) await subscribeWordOfTheDay(email)
    } catch {
      setStatus('idle')
    }
    onDone()
  }

  return (
    <div className="bg-card border border-line rounded-2xl shadow-sm p-6 md:p-10 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-brand mb-3">All done!</p>
      <h2 className="section-title mb-3">Your result is ready</h2>
      <p className="text-muted max-w-md mx-auto mb-8">Enter your email to see your Turkish level.</p>
      <form onSubmit={submit} noValidate className="max-w-md mx-auto text-left">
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
            See my level →
          </button>
        </div>
        {status === 'invalid' && <p className="field-error">Please enter a valid email address.</p>}
        <label className="mt-3 flex gap-2 items-start text-xs text-muted cursor-pointer">
          <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} className="mt-0.5 accent-primary" />
          <span>Yes, send me the free Turkish Word of the Day email. Unsubscribe at any time.</span>
        </label>
      </form>
    </div>
  )
}

function Result({ score, onRetake }) {
  const info = levelInfo[score.result]
  const isLevel = levels.includes(score.result)
  const trialLevel = isLevel ? score.result : 'A1'

  return (
    <div className="bg-card border border-line rounded-2xl shadow-sm p-6 md:p-10 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-brand mb-3">Your level</p>
      <p className="font-serif text-7xl md:text-8xl font-medium text-ink leading-none mb-2">{isLevel ? score.result : 'A1'}</p>
      <p className="font-serif text-2xl text-brand mb-6">{info.name}</p>
      <p className="text-ink leading-relaxed max-w-lg mx-auto mb-2">{info.text}</p>
      <p className="text-sm text-muted mb-8">
        You answered {score.total} of {questions.length} questions correctly.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a href={`/?level=${trialLevel}#trial`} className="btn-primary px-7 py-3.5 text-base">
          Book your free trial lesson →
        </a>
        <button type="button" onClick={onRetake} className="rounded-lg border-2 border-line px-6 py-3 text-sm font-semibold text-ink hover:border-primary transition-colors">
          Take the test again
        </button>
      </div>
    </div>
  )
}

export default function LevelTest() {
  const [stage, setStage] = useState('intro')
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(null)
  const order = useMemo(() => questions.map((q) => shuffle(q.options)), [round])

  useEffect(() => {
    setPageMeta(levelTestMeta.title, levelTestMeta.description)
  }, [])

  const start = () => {
    setRound((r) => r + 1)
    setStage('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const finish = (answers) => {
    const s = scoreTest(answers)
    setScore(s)
    setStage('email')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showResult = () => {
    setStage('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main>
      <header className="bg-hero px-6 pt-12 pb-24 md:pt-16 md:pb-28 text-center">
        <p className="text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent mb-4">Free · Instant result</p>
        <h1 className="font-serif font-medium text-white text-4xl md:text-6xl tracking-[-0.015em] mb-4">Turkish Level Test</h1>
        <p className="text-white/85 text-base md:text-lg max-w-xl mx-auto">
          Find out where you are, from A1 to C1, and what to work on next.
        </p>
      </header>
      <section className="px-6 -mt-14 md:-mt-16 pb-16 md:pb-20">
        <div className="max-w-2xl mx-auto">
          {stage === 'intro' && <Intro onStart={start} />}
          {stage === 'quiz' && <Quiz key={round} order={order} onFinish={finish} />}
          {stage === 'email' && score && <EmailGate score={score} onDone={showResult} />}
          {stage === 'result' && score && <Result score={score} onRetake={start} />}
        </div>
      </section>
    </main>
  )
}
