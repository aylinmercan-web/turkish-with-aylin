import { useEffect, useState } from 'react'

const parts = ['ev', 'ler', 'imiz', 'de', 'ki', 'ler']
const colors = ['bg-primary text-white', 'bg-accent text-deep', 'bg-[#e9b8b3] text-deep', 'bg-white text-deep', 'bg-[#bcd9dd] text-deep', 'bg-accent text-deep']

export default function SuffixNote() {
  const [shown, setShown] = useState(parts.length)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShown(1)
    const timer = setInterval(() => {
      setShown((n) => (n > parts.length + 3 ? 1 : n + 1))
    }, 700)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full max-w-sm rotate-2 bg-accent-light text-deep rounded-sm px-7 pt-8 pb-7 shadow-[0_12px_30px_rgba(11,61,69,0.18)]">
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-24 bg-white/60 rotate-[-3deg]" aria-hidden="true" />
      <p className="font-hand text-2xl mb-5">too many suffixes?</p>
      <p className="flex flex-wrap items-center gap-1.5 min-h-[44px] text-lg font-semibold" aria-label="ev-ler-imiz-de-ki-ler">
        {parts.slice(0, Math.min(shown, parts.length)).map((part, i) => (
          <span key={`${part}-${i}`} className={`suffix-pop rounded-md px-2.5 py-1 ${colors[i]}`}>
            {i === 0 ? part : `-${part}`}
          </span>
        ))}
        {shown > parts.length && <span className="suffix-pop text-2xl" aria-hidden="true">😵</span>}
      </p>
      <p className="font-hand text-xl mt-5 text-deep/80">"the ones in our houses"... in one word!</p>
    </div>
  )
}
