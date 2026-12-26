function Paperclip() {
  return (
    <svg viewBox="0 0 24 60" className="absolute -top-5 left-1/2 -translate-x-1/2 h-10 w-4" fill="none" stroke="#8a97a0" strokeWidth="2.4" strokeLinecap="round">
      <path d="M8 40V12a4 4 0 0 1 8 0v34a7 7 0 0 1-14 0V16" />
    </svg>
  )
}

export default function PriceTag({ price, note }) {
  return (
    <div className="absolute -top-12 right-4 rotate-[4deg] rounded-md bg-accent-light px-4 pt-3 pb-2 text-center text-deep shadow-md">
      <Paperclip />
      <span className="block font-serif text-2xl font-semibold leading-none">{price}</span>
      <span className="block text-[11px] font-semibold mt-1">{note}</span>
    </div>
  )
}
