import { useEffect } from 'react'
import { setPageMeta } from '../utils/meta'

function Section({ section }) {
  return (
    <section className="mt-8">
      {section.heading && <h2 className="font-serif text-xl font-medium text-ink mb-3">{section.heading}</h2>}
      {section.paragraphs?.map((p) => (
        <p key={p} className="text-ink leading-relaxed mb-3">
          {p}
        </p>
      ))}
      {section.list && (
        <ul className="list-disc pl-5 space-y-2 text-ink leading-relaxed">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function LegalPage({ page }) {
  useEffect(() => {
    setPageMeta(`${page.title} | Turkish with Aylin`, page.description)
  }, [page])

  return (
    <main className="px-6 py-14 md:py-20">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-serif text-3xl md:text-4xl font-medium text-ink">{page.title}</h1>
        <p className="text-sm text-muted mt-2 mb-6">Last updated: {page.updated}</p>
        {page.intro.map((p) => (
          <p key={p} className="text-ink leading-relaxed mb-3">
            {p}
          </p>
        ))}
        {page.sections.map((s, i) => (
          <Section key={s.heading || i} section={s} />
        ))}
      </article>
    </main>
  )
}
