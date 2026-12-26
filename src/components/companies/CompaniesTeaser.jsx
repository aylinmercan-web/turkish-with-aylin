export default function CompaniesTeaser() {
  return (
    <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 shadow-sm text-center sm:text-left">
      <div>
        <h3 className="font-serif text-lg font-medium text-ink">Learning Turkish as a team?</h3>
        <p className="text-sm text-muted">Private and small-group lessons for companies and organizations.</p>
      </div>
      <a href="/turkish-for-companies" className="btn-primary whitespace-nowrap">
        Turkish for Companies →
      </a>
    </div>
  )
}
