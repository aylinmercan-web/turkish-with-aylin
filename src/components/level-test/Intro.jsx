export default function Intro({ onStart }) {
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
