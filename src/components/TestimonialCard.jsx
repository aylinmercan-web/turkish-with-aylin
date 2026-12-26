import { CA, DE, GB, GR, IE, JP, RU, US } from 'country-flag-icons/react/3x2'
import julia from '../assets/julia.webp'
import stavroula from '../assets/stavroula.webp'

const flags = { CA, DE, GB, GR, IE, JP, RU, US }
const photos = { julia, stavroula }

function HighlightedText({ text, highlight }) {
  const start = highlight ? text.indexOf(highlight) : -1
  if (start === -1) return text

  const end = start + highlight.length
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-[#fff27a] text-[#1d2b2e] rounded-sm px-0.5 box-decoration-clone">{highlight}</mark>
      {text.slice(end)}
    </>
  )
}

function Avatar({ name, country, photo }) {
  const Flag = flags[country]
  const src = photos[photo]

  return (
    <span className="relative h-10 w-10 rounded-full bg-primary text-white font-semibold flex items-center justify-center flex-shrink-0">
      {src ? <img src={src} alt="" className="h-full w-full rounded-full object-cover" /> : name.charAt(0)}
      {Flag && (
        <span className="absolute -bottom-0.5 -right-1 h-4 w-4 rounded-full overflow-hidden ring-2 ring-[rgb(var(--c-card))]">
          <Flag title={country} className="h-full w-auto max-w-none -ml-1" />
        </span>
      )}
    </span>
  )
}

export default function TestimonialCard({ item }) {
  return (
    <figure className="w-[300px] sm:w-[360px] flex-shrink-0 bg-card border border-line rounded-xl p-6">
      <figcaption className="flex items-center gap-3 mb-4">
        <Avatar name={item.name} country={item.country} photo={item.photo} />
        <span>
          <span className="block font-semibold text-ink text-sm">{item.name}</span>
          <span className="block text-xs text-muted">{item.lessons}</span>
        </span>
      </figcaption>
      <blockquote className="text-ink text-sm leading-relaxed line-clamp-6">
        <HighlightedText text={item.text} highlight={item.highlight} />
      </blockquote>
    </figure>
  )
}
