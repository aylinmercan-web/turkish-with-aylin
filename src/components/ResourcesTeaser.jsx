import { resourcePages } from '../data/resources'

export default function ResourcesTeaser() {
  return (
    <section id="resources" className="px-6 py-16 md:py-20 bg-soft">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-2 text-center">Free Resources</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">Guides, practice and a level test to keep you learning between lessons.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {resourcePages.map((p) => (
            <a key={p.path} href={p.path} className="group rounded-2xl border border-line bg-card p-6 shadow-sm hover:border-primary transition-colors flex flex-col">
              <h3 className="font-serif text-xl font-medium text-ink mb-2">{p.label}</h3>
              <p className="text-sm text-muted mb-4 flex-1">{p.teaser}</p>
              <span className="text-sm font-semibold text-brand group-hover:underline">Open →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
