import { currentPath } from '../utils/path'
import { requestTrialForm } from '../utils/trial'

export default function TrialBanner({ className = '' }) {
  const href = currentPath() === '/' ? '#trial' : '/#trial'

  const openTrial = (e) => {
    if (currentPath() !== '/') return
    e.preventDefault()
    requestTrialForm()
  }

  return (
    <a
      href={href}
      onClick={openTrial}
      className={`group block bg-accent text-deep hover:bg-accent-light transition-colors ${className}`}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        <span className="rounded-full bg-flag px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-white">
          FREE TRIAL
        </span>
        <span className="text-sm md:text-base font-semibold">
          Your first 25-minute lesson is free
          <span className="font-normal text-deep/70"> · Limited time only</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-1 text-sm font-bold underline decoration-deep/30 underline-offset-4 group-hover:decoration-deep">
          Book now →
        </span>
      </div>
    </a>
  )
}
