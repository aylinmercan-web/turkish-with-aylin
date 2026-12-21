import { useState } from 'react'
import useEmailForm from '../hooks/useEmailForm'
import EmailField from './forms/EmailField'
import { sendForm } from '../api/axiosInstance'
import { site } from '../config'

const exams = ['TYS', 'TÖMER', 'University exam', 'Not sure yet']

const askText = "Merhaba Aylin! My Turkish is around B1. How can I get ready for the exam camp?"

const info = [
  'Intensive: twice a week × 2 hours (4 hours a week)',
  '12 weeks (3 months)',
  'Live on Zoom',
  'Small group',
  'Practice in the real exam format',
]

export default function ExamPrepGroup() {
  const [exam, setExam] = useState(exams[0])
  const form = useEmailForm((email) => sendForm(`Exam camp waitlist: ${exam}`, { email, Exam: exam }))

  return (
    <div className="mt-6 bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:gap-10">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className="rounded-lg bg-accent px-3 py-1 text-sm font-extrabold text-deep">B2+</span>
          <span className="whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
            Coming soon
          </span>
        </div>
        <h3 className="text-lg font-medium text-ink mb-2">TYS &amp; TÖMER Exam Camp</h3>
        <p className="text-sm text-ink leading-relaxed mb-4">
          A 3-month intensive camp for students at B2 level or above who need a Turkish proficiency certificate to
          study at a university or medical school, or do a master's in Türkiye. We focus on the exam format,
          strategies and lots of practice in reading, listening, writing and speaking.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-brand">
          {info.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>

      <form onSubmit={form.handleSubmit} noValidate className="mt-6 md:mt-0 md:w-80 flex-shrink-0">
        {form.status === 'done' ? (
          <p className="text-sm font-semibold text-brand">
            Thanks! You're on the list. I'll email you when the group opens.
          </p>
        ) : (
          <>
            <p className="text-sm font-semibold text-ink mb-3">Join the waitlist and be the first to know.</p>
            <label className="field-label" htmlFor="exam">
              Which exam?
            </label>
            <select id="exam" value={exam} onChange={(e) => setExam(e.target.value)} className="field-input mb-3">
              {exams.map((e) => (
                <option key={e}>{e}</option>
              ))}
            </select>
            <EmailField form={form} buttonText="Join" />
            <p className="text-xs text-muted mt-3">
              Not sure if you're B2 yet?{' '}
              <a href="/level-test" className="text-brand font-semibold underline">
                Take the free level test
              </a>
            </p>
            {site.whatsapp && (
              <p className="text-xs text-muted mt-2">
                Around B1?{' '}
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(askText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand font-semibold underline"
                >
                  Message me
                </a>{' '}
                and I'll tell you how to get ready.
              </p>
            )}
          </>
        )}
      </form>
    </div>
  )
}
