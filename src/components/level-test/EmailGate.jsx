import { useState } from 'react'
import { sendForm } from '../../api/axiosInstance'
import { sendLevelTestResult, subscribeWordOfTheDay } from '../../api/newsletter'
import { questions, levels, displayLevel } from '../../data/levelTest'
import useEmailForm from '../../hooks/useEmailForm'
import EmailField from '../forms/EmailField'
import NewsletterCheckbox from '../forms/NewsletterCheckbox'
import PrivacyNote from '../forms/PrivacyNote'

export default function EmailGate({ score, onDone }) {
  const [news, setNews] = useState(false)
  const form = useEmailForm(async (email) => {
    try {
      await sendLevelTestResult(email, displayLevel(score.result))
      await sendForm(`Level test result: ${score.result} (${email})`, {
        email,
        Level: score.result,
        Score: `${score.total}/${questions.length}`,
        'By level': levels.map((l) => `${l} ${score.byLevel[l]}/6`).join(', '),
        Newsletter: news ? 'Yes' : 'No',
      })
      if (news) await subscribeWordOfTheDay(email)
    } catch {
      return onDone()
    }
    onDone()
  })

  return (
    <div className="bg-card border border-line rounded-2xl shadow-sm p-6 md:p-10 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-brand mb-3">All done!</p>
      <h2 className="section-title mb-3">Your result is ready</h2>
      <p className="text-muted max-w-md mx-auto mb-8">
        Enter your email to see your Turkish level. I'll also send your result to your inbox.
      </p>
      <form onSubmit={form.handleSubmit} noValidate className="max-w-md mx-auto text-left">
        <EmailField form={form} buttonText="See my level →" />
        <NewsletterCheckbox checked={news} onChange={setNews} />
        <PrivacyNote />
      </form>
    </div>
  )
}
