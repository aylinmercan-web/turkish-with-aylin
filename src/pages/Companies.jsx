import { useEffect } from 'react'
import { setPageMeta } from '../utils/meta'
import { companiesMeta, audiences, offers, steps } from '../data/companies'
import CheckList from '../components/CheckList'
import ProposalForm from '../components/companies/ProposalForm'
import photo from '../assets/companies.jpg'
import GuideTeaser from '../components/companies/GuideTeaser'

export default function Companies() {
  useEffect(() => {
    setPageMeta(companiesMeta.title, companiesMeta.description)
  }, [])

  return (
    <main>
      <section className="bg-hero px-6 py-14 md:py-20 text-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">For companies &amp; organizations</p>
            <h1 className="font-serif text-3xl md:text-5xl font-medium leading-tight mb-5">Turkish for Companies &amp; Organizations</h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8">
              Online Turkish training to help your international team communicate confidently with Turkish colleagues,
              clients and partners, wherever they work.
            </p>
            <a href="#proposal" className="inline-flex rounded-lg bg-accent px-6 py-3 font-bold text-deep shadow-md hover:bg-accent-light">
              Request a Proposal
            </a>
          </div>
          <img src={photo} alt="A teacher giving a lesson to a team around a meeting table" className="w-full rounded-2xl shadow-lg" />
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title mb-5 text-center">My Experience</h2>
          <div className="space-y-4 text-ink text-lg leading-relaxed text-center">
            <p>
              I hold a master’s degree in Interpersonal Communication, with a thesis on cross-cultural communication. I
              started teaching in 2016, teaching English and French at language schools and in private lessons, and
              later moved on to teaching Turkish. Since 2020, I have given over 6,000 online Turkish lessons, and I have taught more than 400 students of all ages and from a wide range
              of professions, from all around the world.
            </p>
            <p>
              My teaching experience includes private lessons for U.S. diplomats studying Turkish at the Foreign Service
              Institute (FSI), whom I have helped prepare for professional Turkish proficiency exams.
            </p>
            <p>
              I have also taught academics affiliated with Princeton University, the University of California and
              Boğaziçi University, as well as business executives and international professionals living in Türkiye and
              abroad.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 bg-soft">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-serif text-2xl font-medium text-ink mb-5">Who it’s for</h2>
            <CheckList items={audiences} />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-medium text-ink mb-5">What I offer</h2>
            <CheckList items={offers} />
            <GuideTeaser />
          </div>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-title mb-10 text-center">How it works</h2>
          <ol className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <span className="font-serif text-2xl text-brand">{i + 1}</span>
                <h3 className="font-medium text-ink mt-2 mb-1">{s.title}</h3>
                <p className="text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="proposal" className="px-6 py-14 bg-soft scroll-mt-24">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title mb-2 text-center">Request a Proposal</h2>
          <p className="text-muted text-center mb-8">Tailored programs based on your organization’s needs.</p>
          <ProposalForm />
        </div>
      </section>
    </main>
  )
}
