import { packageDiscount, packageSize, privatePrices } from '../data/prices'

export default function PrivatePrices() {
  return (
    <div className="rounded-xl bg-soft p-4">
      <dl className="space-y-2">
        {privatePrices.map((p) => (
          <div key={p.duration} className="flex items-baseline justify-between gap-3">
            <dt className="text-sm text-muted">{p.duration}</dt>
            <dd className="font-serif text-2xl font-medium text-ink">${p.price}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 border-t border-line pt-3 text-xs text-muted">
        <span className="font-semibold text-ink">
          {packageSize}-lesson package: {packageDiscount}% off
        </span>
        <br />
        {privatePrices.map((p) => `${p.duration} $${p.packagePrice}`).join(' · ')}
      </p>
    </div>
  )
}
