import { useState } from 'react'
import { sendForm } from '../api/axiosInstance'
import { subscribeWordOfTheDay } from '../api/newsletter'
import useEmailForm from '../hooks/useEmailForm'
import EmailField from './forms/EmailField'
import NewsletterCheckbox from './forms/NewsletterCheckbox'
import PrivacyNote from './forms/PrivacyNote'

function startDownload(file) {
  const a = document.createElement('a')
  a.href = file
  a.download = ''
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function GuideCard({ guide }) {
  const [news, setNews] = useState(false)
  const form = useEmailForm(async (email) => {
    try {
      await sendForm(`Free guide: ${guide.title}`, { email, Guide: guide.title, Newsletter: news ? 'Yes' : 'No' })
      if (news) await subscribeWordOfTheDay(email)
    } catch {
      return startDownload(guide.file)
    }
    startDownload(guide.file)
  })

  return (
    <div id={`guide-${guide.id}`} className="bg-card rounded-2xl border border-line p-6 md:p-8 shadow-sm md:flex md:gap-8 md:items-center">
      <img
        src={guide.cover}
        alt={`${guide.title} cover`}
        width={guide.width}
        height={guide.height}
        loading="lazy"
        className="w-40 md:w-48 mx-auto md:mx-0 rounded-lg shadow-lg flex-shrink-0 mb-6 md:mb-0"
      />
      <div className="flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-brand mb-1">
          {guide.label}
        </p>
        <h3 lang={guide.titleLang} className="text-xl md:text-2xl font-medium text-ink mb-2">{guide.title}</h3>
        <p className="text-sm text-muted mb-5">
          {guide.text}
          {guide.more && (
            <>
              {' '}
              <a href={guide.more.href} className="font-semibold text-brand underline underline-offset-4 hover:no-underline">
                {guide.more.text}
              </a>
            </>
          )}
        </p>

        {form.status === 'done' ? (
          <p className="text-sm font-semibold text-brand">
            Thank you! Your download has started. If it didn't,{' '}
            <a href={guide.file} download className="font-semibold underline">
              click here
            </a>
            .
            {news && (
              <span className="block mt-1 text-muted">
                To get the Word of the Day, please confirm the email I've just sent you. Can't find it? Check your spam
                or promotions folder.
              </span>
            )}
          </p>
        ) : (
          <form onSubmit={form.handleSubmit} noValidate className="max-w-md">
            <EmailField form={form} buttonText="Get the free PDF" />
            <NewsletterCheckbox
              checked={news}
              onChange={setNews}
              text="Yes, send me the free Turkish Word of the Day email, and tell me about new free guides. Unsubscribe at any time."
            />
            <PrivacyNote />
          </form>
        )}
      </div>
    </div>
  )
}
