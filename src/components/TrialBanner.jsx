import { currentPath } from '../utils/path'

export default function TrialBanner({ className = '' }) {
  const href = currentPath() === '/' ? '#trial' : '/#trial'

  return (
    <a
      href={href}
      className={`group block bg-yellow-300 text-gray-900 hover:bg-yellow-200 transition-colors ${className}`}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-center gap-3 md:gap-5">
        <span className="flex h-14 w-14 md:h-16 md:w-16 flex-shrink-0 -rotate-12 items-center justify-center rounded-full bg-red-600 text-xs md:text-sm font-black leading-tight text-white shadow-lg ring-4 ring-white text-center">
          FREE
          <br />
          TRIAL
        </span>
        <span className="text-sm md:text-lg font-bold leading-snug">
          Your first 25-minute lesson is free!
          <span className="block text-xs md:text-sm font-semibold text-red-700">Limited time only</span>
        </span>
        <span className="hidden sm:inline-flex flex-shrink-0 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow group-hover:bg-red-700">
          Book now →
        </span>
      </div>
    </a>
  )
}
