import { useState } from 'react'
import { questions } from '../../data/levelTest'

export default function Quiz({ order, onFinish }) {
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
