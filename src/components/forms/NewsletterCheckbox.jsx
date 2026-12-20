export default function NewsletterCheckbox({ checked, onChange, text }) {
  return (
    <label className="mt-3 flex gap-2 items-start text-xs text-muted cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 accent-primary"
      />
      <span>{text ?? 'Yes, send me the free Turkish Word of the Day email. Unsubscribe at any time.'}</span>
    </label>
  )
}
