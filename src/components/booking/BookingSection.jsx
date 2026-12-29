import { useEffect, useState } from 'react'
import { onTrialRequest } from '../../utils/trial'
import { levels } from '../../data/levelTest'
import { site } from '../../config'
import LessonCalendar from './LessonCalendar'
import LessonInfo from './LessonInfo'
import BookingForm from '../BookingForm'
import { priceFor } from '../../data/prices'

const privateText = 'A 1-to-1 lesson planned around your goals: speaking, grammar, exam preparation or whatever you need.'

const lessons = [
  {
    id: 'trial',
    label: 'Free trial',
    title: 'Free trial lesson',
    duration: '25 min',
    text: "A free lesson to get to know each other. We'll talk about your goals, check your level and plan your lessons.",
    calLink: 'turkishwithaylin/free-trial-lesson',
  },
  { id: 'private30', label: 'Private lesson', title: 'Private lesson', duration: '30 min', price: `$${priceFor('30 min')}`, text: privateText, calLink: 'turkishwithaylin/private-lesson-30-min' },
  { id: 'private60', label: 'Private lesson', title: 'Private lesson', duration: '60 min', price: `$${priceFor('60 min')}`, text: privateText, calLink: 'turkishwithaylin/private-lesson-60-min' },
]

function LessonTabs({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-2 mb-6 max-w-2xl mx-auto">
      {lessons.map((l) => (
        <button
          key={l.id}
          type="button"
          onClick={() => onSelect(l.id)}
          className={`rounded-xl border px-3 py-3 text-center transition-colors ${
            selected === l.id ? 'border-primary bg-primary text-white' : 'border-line bg-card text-ink hover:border-primary'
          }`}
        >
          <span className="block text-sm font-semibold">{l.label}</span>
          <span className={`block text-xs ${selected === l.id ? 'text-white/80' : 'text-muted'}`}>
            {[l.duration, l.price].filter(Boolean).join(' · ')}
          </span>
        </button>
      ))}
    </div>
  )
}

export default function BookingSection() {
  const [selected, setSelected] = useState('trial')
  const [level, setLevel] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(
    () =>
      onTrialRequest(() => {
        const fromTest = new URLSearchParams(window.location.search).get('level')
        if (levels.includes(fromTest)) setLevel(fromTest)
        setSelected('trial')
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
      }),
    [],
  )

  const lesson = lessons.find((l) => l.id === selected)

  return (
    <section id="booking" className="px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-2 text-center">Book a Lesson</h2>
        <p className="text-muted mb-8 text-center">
          Choose a lesson and pick a time. My free slots are shown in your own time zone.
        </p>

        <LessonTabs selected={selected} onSelect={setSelected} />

        <LessonInfo lesson={lesson} />
        <LessonCalendar calLink={lesson.calLink} notes={level && `Level test result: ${level}`} />

        <p className="text-sm text-muted text-center mt-6">
          Group class or a question?{' '}
          {site.whatsapp && (
            <>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="text-brand font-semibold underline"
              >
                Message me on WhatsApp
              </a>{' '}
              or{' '}
            </>
          )}
          <button type="button" onClick={() => setShowForm((s) => !s)} className="text-brand font-semibold underline">
            email me
          </button>
          .
        </p>

        {showForm && (
          <div className="max-w-xl mx-auto mt-6">
            <BookingForm />
          </div>
        )}
      </div>
    </section>
  )
}
