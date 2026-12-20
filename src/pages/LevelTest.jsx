import { useEffect, useState } from 'react'
import { setPageMeta } from '../utils/meta'
import { questions, scoreTest } from '../data/levelTest'
import Intro from '../components/level-test/Intro'
import Quiz from '../components/level-test/Quiz'
import EmailGate from '../components/level-test/EmailGate'
import Result from '../components/level-test/Result'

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

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export default function LevelTest() {
  const [stage, setStage] = useState('intro')
  const [round, setRound] = useState(0)
  const [order, setOrder] = useState([])
  const [score, setScore] = useState(null)

  useEffect(() => {
    setPageMeta(levelTestMeta.title, levelTestMeta.description)
  }, [])

  const goTo = (next) => {
    setStage(next)
    scrollToTop()
  }

  const start = () => {
    setOrder(questions.map((q) => shuffle(q.options)))
    setRound((r) => r + 1)
    goTo('quiz')
  }

  const finish = (answers) => {
    setScore(scoreTest(answers))
    goTo('email')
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
          {stage === 'email' && <EmailGate score={score} onDone={() => goTo('result')} />}
          {stage === 'result' && <Result score={score} onRetake={start} />}
        </div>
      </section>
    </main>
  )
}
