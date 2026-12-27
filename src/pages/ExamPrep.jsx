import { useEffect } from 'react'
import { setPageMeta } from '../utils/meta'
import { examMeta, audiences, skills, options } from '../data/examPrep'
import CheckList from '../components/CheckList'
import ExamPrepGroup from '../components/ExamPrepGroup'

export default function ExamPrep() {
  useEffect(() => {
    setPageMeta(examMeta.title, examMeta.description)
  }, [])

  return (
    <main>
      <section className="bg-hero px-6 py-14 md:py-20 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">Turkish proficiency exams</p>
          <h1 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-5">TYS &amp; TÖMER Exam Preparation</h1>
          <p className="text-white/85 text-lg leading-relaxed mb-8">
            Get ready for your Turkish proficiency exam online, with real exam practice in all four skills and an
            experienced native teacher.
          </p>
          <a href="#options" className="inline-flex rounded-lg bg-accent px-6 py-3 font-bold text-deep shadow-md hover:bg-accent-light">
            See the options
          </a>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title mb-6 text-center">Who it’s for</h2>
          <CheckList items={audiences} />
        </div>
      </section>

      <section className="px-6 py-14 bg-soft">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title mb-3 text-center">What we practise</h2>
          <p className="text-muted text-center mb-10 max-w-2xl mx-auto">
            Every skill counts in the exam, so we work on all four, in the real exam format.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {skills.map((s) => (
              <div key={s.title} className="rounded-2xl border border-line bg-card p-6 shadow-sm">
                <h3 className="font-serif text-xl font-medium text-ink mb-2">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="options" className="px-6 py-14 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title mb-10 text-center">Two ways to prepare</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {options.map((o) => (
              <div key={o.title} className="rounded-2xl border border-line bg-card p-6 shadow-sm flex flex-col">
                <span className="self-start rounded-lg bg-accent px-3 py-1 text-sm font-extrabold text-deep mb-3">{o.badge}</span>
                <h3 className="font-serif text-2xl font-medium text-ink mb-4">{o.title}</h3>
                <div className="mb-6 flex-1">
                  <CheckList items={o.points} />
                </div>
                <a href={o.href} className="btn-primary text-center">
                  {o.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="exam-camp" className="px-6 pb-14 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <ExamPrepGroup />
        </div>
      </section>

      <section className="px-6 py-14 bg-soft">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title mb-4">Not sure where to start?</h2>
          <p className="text-muted mb-6">
            Read my guide to the TYS and TÖMER exams, or take the free level test to see where you are.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/blog/turkish-proficiency-exam-tys-tomer" className="btn-primary">
              Read the exam guide
            </a>
            <a href="/level-test" className="inline-flex items-center justify-center rounded-lg border border-brand px-5 py-3 font-semibold text-brand hover:bg-brand hover:text-white">
              Take the level test
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
