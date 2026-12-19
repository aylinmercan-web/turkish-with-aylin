import { currentPath } from '../utils/path'

export default function TrialBanner({ className = '' }) {
  const href = currentPath() === '/' ? '#trial' : '/#trial'

  return (
    <a
      href={href}
      className={`group block bg-[#F3DFA2] text-[#0B3D45] hover:bg-[#F7E8BC] transition-colors ${className}`}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
        <span className="rounded-full bg-[#C8102E] px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-white">
          FREE TRIAL
        </span>
        <span className="text-sm md:text-base font-semibold">
          Your first 25-minute lesson is free
          <span className="font-normal text-[#0B3D45]/70"> · Limited time only</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-1 text-sm font-bold underline decoration-[#0B3D45]/30 underline-offset-4 group-hover:decoration-[#0B3D45]">
          Book now →
        </span>
      </div>
    </a>
  )
}
