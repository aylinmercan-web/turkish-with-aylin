import { useState } from 'react'
import useEmailForm from '../hooks/useEmailForm'
import EmailField from './forms/EmailField'
import { sendForm } from '../api/axiosInstance'
import { site } from '../config'
import PrivacyNote from './forms/PrivacyNote'

const exams = ['TYS', 'TÖMER', 'University exam', 'Not sure yet']

const askText = 'Merhaba Aylin! My Turkish is around B1. How can I get ready for the exam camp?'

const features = [
  '12 weeks, 48 hours in total',
  'Twice a week, 2 hours each',
  'Live on Zoom, 4–8 students',
  'Real exam format',
  'Weekly writing feedback',
  'Telegram group for homework, practice and peer support',
]

const extra = 'A monthly mock exam with feedback, on top of your lessons'

const prices = [
  { amount: '$330', label: 'Pay in full', note: 'Save $30', highlight: true },
  { amount: '$120', label: 'Every 4 weeks', note: '3 payments' },
]

function PriceOptions() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {prices.map((p) => (
        <div
          key={p.label}
          className={`rounded-xl p-4 text-center ${p.highlight ? 'bg-accent text-deep' : 'border border-white/25 text-white'}`}
        >
          <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{p.label}</p>
          <p className="font-serif text-3xl font-medium my-1">{p.amount}</p>
          <p className="text-xs font-semibold opacity-80">{p.note}</p>
        </div>
      ))}
    </div>
  )
}

export default function ExamPrepGroup({ showLink = false }) {
  const [exam, setExam] = useState(exams[0])
  const form = useEmailForm((email) => sendForm(`Exam camp waitlist: ${exam}`, { email, Exam: exam }))

  return (
    <div className="mt-6 rounded-2xl bg-hero text-white p-6 md:p-10 shadow-sm md:flex md:gap-10">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-4">
          <span className="rounded-lg bg-accent px-3 py-1 text-sm font-extrabold text-deep">B2+</span>
          <span className="whitespace-nowrap rounded-full border border-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
            Coming soon
          </span>
        </div>
        <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3">TYS &amp; TÖMER Exam Camp</h3>
        <p className="text-sm text-white/85 leading-relaxed mb-6">
          A 3-month intensive camp for students at B2 level or above who need a Turkish proficiency certificate to
          study at a university or medical school, or do a master's in Türkiye. We focus on the exam format,
          strategies and lots of practice in reading, listening, writing and speaking.
        </p>
        {showLink && (
          <a href="/tys-tomer-exam" className="inline-block -mt-3 mb-6 text-sm font-semibold text-accent underline">
            More about TYS &amp; TÖMER preparation →
          </a>
        )}
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {features.map((f) => (
            <li key={f} className="flex gap-2 text-sm">
              <span className="text-accent font-bold">✓</span>
              {f}
            </li>
          ))}
          <li className="flex gap-2 text-sm sm:col-span-2 font-semibold text-accent">
            <span className="font-bold">✓</span>
            {extra}
          </li>
        </ul>
      </div>

      <div className="mt-8 md:mt-0 md:w-80 flex-shrink-0">
        <PriceOptions />
        <p className="text-xs text-white/70 text-center mt-2 mb-6">The group starts once 4 students have joined.</p>

        <form onSubmit={form.handleSubmit} noValidate>
          {form.status === 'done' ? (
            <p className="text-sm font-semibold text-accent">
              Thanks! You're on the list. I'll email you when the group opens.
            </p>
          ) : (
            <>
              <p className="text-sm font-semibold mb-3">Join the waitlist and be the first to know.</p>
              <label className="block text-sm font-medium mb-1" htmlFor="exam">
                Which exam?
              </label>
              <select id="exam" value={exam} onChange={(e) => setExam(e.target.value)} className="field-input mb-3">
                {exams.map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
              <EmailField form={form} buttonText="Join" buttonClassName="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-deep transition-colors hover:bg-accent-light" />
              <p className="text-xs text-white/70 mt-3">
                Not sure if you're B2 yet?{' '}
                <a href="/level-test" className="text-accent font-semibold underline">
                  Take the free level test
                </a>
              </p>
              {site.whatsapp && (
                <p className="text-xs text-white/70 mt-2">
                  Around B1?{' '}
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(askText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent font-semibold underline"
                  >
                    Message me
                  </a>{' '}
                  and I'll tell you how to get ready.
                </p>
              )}
              <PrivacyNote dark />
            </>
          )}
        </form>
      </div>
    </div>
  )
}
