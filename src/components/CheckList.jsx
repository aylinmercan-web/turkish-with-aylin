export default function CheckList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink">
          <span aria-hidden="true" className="mt-0.5 font-bold text-brand">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
