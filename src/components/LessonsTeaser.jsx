const lessons = [
  { href: '/private-lessons', title: '1-to-1 Lessons', text: 'Private online lessons planned around your goals.' },
  { href: '/group-classes', title: 'Group Classes', text: 'Small online groups and a weekly conversation club.' },
  { href: '/tys-tomer-exam', title: 'TYS & TÖMER Exam', text: 'Get ready for your Turkish proficiency exam.' },
  { href: '/turkish-for-kids', title: 'Kids', text: 'Fun lessons with flashcards and games.' },
]

export default function LessonsTeaser() {
  return (
    <section className="px-6 py-16 md:py-20 bg-soft">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-2 text-center">Lessons</h2>
        <p className="text-muted mb-10 text-center max-w-xl mx-auto">Choose the way that suits you best.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {lessons.map((l) => (
            <a key={l.href} href={l.href} className="group rounded-2xl border border-line bg-card p-6 shadow-sm hover:border-primary transition-colors flex flex-col">
              <h3 className="font-serif text-xl font-medium text-ink mb-2">{l.title}</h3>
              <p className="text-sm text-muted mb-4 flex-1">{l.text}</p>
              <span className="text-sm font-semibold text-brand group-hover:underline">See more →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
