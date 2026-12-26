import { useState } from 'react'
import { sendForm } from '../../api/axiosInstance'
import { isValidEmail } from '../../utils/validation'
import PrivacyNote from '../forms/PrivacyNote'

const formats = ['One-to-one lessons', 'Small-group lessons', 'Both', 'Not sure yet']

const initialForm = { name: '', organization: '', email: '', learners: '', format: '', message: '' }

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'Please enter your name.'
  if (form.organization.trim().length < 2) errors.organization = 'Please enter your company or organization.'
  if (!isValidEmail(form.email)) errors.email = 'Please enter a valid email address.'
  return errors
}

export default function ProposalForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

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
      await sendForm(`Corporate proposal request from ${form.organization}`, {
        Name: form.name,
        Organization: form.organization,
        email: form.email,
        'Number of learners': form.learners || '-',
        'Preferred format': form.format || '-',
        Message: form.message || '-',
      })
      setStatus('success')
      setForm(initialForm)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p className="rounded-2xl border border-line bg-card p-8 text-center font-semibold text-brand">
        Thank you! I’ll reply by email within two working days.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-card rounded-2xl border border-line p-6 md:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="field-label" htmlFor="name">Your name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} className="field-input" />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="organization">Company / Organization</label>
          <input id="organization" name="organization" value={form.organization} onChange={handleChange} className="field-input" />
          {errors.organization && <p className="field-error">{errors.organization}</p>}
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="field-input" placeholder="you@company.com" />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label className="field-label" htmlFor="learners">Number of learners (optional)</label>
          <input id="learners" name="learners" value={form.learners} onChange={handleChange} className="field-input" placeholder="e.g. 5" />
        </div>
        <div>
          <label className="field-label" htmlFor="format">Preferred format (optional)</label>
          <select id="format" name="format" value={form.format} onChange={handleChange} className="field-input">
            <option value="">Select...</option>
            {formats.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="message">What does your team need? (optional)</label>
        <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={3} className="field-input" placeholder="Levels, goals, preferred schedule..." />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
        {status === 'sending' ? 'Sending...' : 'Request a Proposal'}
      </button>
      {status === 'error' && (
        <p className="text-sm text-red-600 dark:text-red-400 text-center">Something went wrong, please try again.</p>
      )}
      <PrivacyNote className="text-center" />
    </form>
  )
}
