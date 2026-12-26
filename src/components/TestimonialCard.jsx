function HighlightedText({ text, highlight }) {
  const start = highlight ? text.indexOf(highlight) : -1
  if (start === -1) return text

  const end = start + highlight.length
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-accent-light text-ink rounded-sm px-0.5 box-decoration-clone">{highlight}</mark>
      {text.slice(end)}
    </>
  )
}

export default function TestimonialCard({ item }) {
  return (
    <figure className="w-[300px] sm:w-[360px] flex-shrink-0 bg-card border border-line rounded-xl p-6">
      <figcaption className="flex items-center gap-3 mb-4">
        <span className="h-10 w-10 rounded-full bg-primary text-white font-semibold flex items-center justify-center flex-shrink-0">
          {item.name.charAt(0)}
        </span>
        <span>
          <span className="block font-semibold text-ink text-sm">{item.name}</span>
          <span className="block text-xs text-muted">{item.lessons} · italki</span>
        </span>
      </figcaption>
      <blockquote className="text-ink text-sm leading-relaxed line-clamp-6">
        <HighlightedText text={item.text} highlight={item.highlight} />
      </blockquote>
    </figure>
  )
}
