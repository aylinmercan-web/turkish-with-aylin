import { questions, levels, levelInfo } from '../../data/levelTest'

export default function Result({ score, onRetake }) {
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
