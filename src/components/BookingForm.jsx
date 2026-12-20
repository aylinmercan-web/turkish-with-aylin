import { useEffect, useState } from 'react'
import { sendForm } from '../api/axiosInstance'
import { isValidEmail } from '../utils/validation'
import { onTrialRequest } from '../utils/trial'
import { levels } from '../data/levelTest'
import TrialBanner from './TrialBanner'

const initialForm = { name: '', email: '', type: 'private', level: '', date: '', reason: '', message: '' }

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'Name must be at least 3 characters.'
  if (!isValidEmail(form.email)) errors.email = 'Please enter a valid email address.'
  if (!form.level) errors.level = 'Please select a level.'
  if (form.type !== 'group' && !form.date) errors.date = 'Please select a date.'
  if (form.type === 'trial' && form.reason.trim().length < 10) errors.reason = 'Please tell me a little about why you want to learn Turkish.'
  return errors
}

export default function BookingForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [levelFromTest, setLevelFromTest] = useState(false)

  useEffect(
    () =>
      onTrialRequest(() => {
        const level = new URLSearchParams(window.location.search).get('level')
        const fromTest = levels.includes(level)
        setLevelFromTest(fromTest)
        setForm((f) => ({ ...f, type: 'trial', level: fromTest ? level : f.level }))
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
      }),
    [],
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const currentErrors = validate(form)
    setErrors(currentErrors)
    if (Object.keys(currentErrors).length > 0) return

    setStatus('sending')
    try {
      const typeName = { private: 'Private lesson', group: 'Group class', trial: 'Free trial lesson (25 min)' }[form.type]
      await sendForm(`${typeName} request from ${form.name}`, {
        Name: form.name,
        email: form.email,
        'Lesson type': typeName,
        Level: form.level,
        'Preferred date': form.date || '-',
        'Why Turkish': form.reason || '-',
        Message: form.message || '-',
      })
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="booking" className="px-6 pb-16 md:pb-20">
      <TrialBanner className="-mx-6 mb-16 md:mb-20" />
      <div className="max-w-xl mx-auto">
        <h2 className="section-title mb-2 text-center">Book a Lesson</h2>
        <p className="text-muted mb-8 text-center">Pick a level and a date that works for you, and I'll get back to you.</p>

        <form onSubmit={handleSubmit} noValidate className="bg-card rounded-2xl border border-line p-6 md:p-8 space-y-5">
          <div>
            <label className="field-label" htmlFor="name">Your Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className="field-input" placeholder="Full name" />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div>
            <label className="field-label" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="field-input" placeholder="you@example.com" />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>

          <div>
            <label className="field-label" htmlFor="type">Lesson Type</label>
            <select id="type" name="type" value={form.type} onChange={handleChange} className="field-input">
              <option value="trial">Free trial lesson (25 min)</option>
              <option value="private">Private lesson</option>
              <option value="group">Group class</option>
            </select>
            {form.type === 'trial' && !levelFromTest && (
              <p className="mt-2 text-xs text-muted">
                Not sure of your level?{' '}
                <a href="/level-test" className="font-semibold text-brand underline underline-offset-2">
                  Take the free level test first (15 min) →
                </a>
              </p>
            )}
          </div>

          <div>
            <label className="field-label" htmlFor="level">Your Level</label>
            <select id="level" name="level" value={form.level} onChange={handleChange} className="field-input">
              <option value="">Select</option>
              <option value="A1">A1 – Beginner</option>
              <option value="A2">A2 – Elementary</option>
              <option value="B1">B1 – Intermediate</option>
              <option value="B2">B2 – Upper intermediate</option>
              <option value="C1">C1 – Advanced</option>
              <option value="not sure">Not sure</option>
            </select>
            {errors.level && <p className="field-error">{errors.level}</p>}
          </div>

          {form.type === 'trial' && (
            <div>
              <label className="field-label" htmlFor="reason">Why do you want to learn Turkish?</label>
              <textarea id="reason" name="reason" value={form.reason} onChange={handleChange} rows={2} className="field-input" placeholder="Work, family, moving to Turkey, travel..." />
              {errors.reason && <p className="field-error">{errors.reason}</p>}
            </div>
          )}

          <div>
            <label className="field-label" htmlFor="date">Preferred Date{form.type === 'group' && ' (optional)'}</label>
            <input id="date" name="date" type="date" value={form.date} onChange={handleChange} className="field-input" />
            {errors.date && <p className="field-error">{errors.date}</p>}
          </div>

          <div>
            <label className="field-label" htmlFor="message">Message (optional)</label>
            <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={3} className="field-input" placeholder="A few words about your goals..." />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send Booking Request'}
          </button>

          {status === 'success' && (
            <p className="text-sm font-semibold text-brand text-center">Thanks! Your request has been sent. I'll reply by email soon.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-600 dark:text-red-400 text-center">Something went wrong, please try again.</p>
          )}
        </form>
      </div>
    </section>
  )
}
