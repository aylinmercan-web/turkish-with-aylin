import { subscribeWordOfTheDay } from '../api/newsletter'
import useEmailForm from '../hooks/useEmailForm'
import EmailField from './forms/EmailField'
import PrivacyNote from './forms/PrivacyNote'

export function WordSignup({ dark = false }) {
  const form = useEmailForm(subscribeWordOfTheDay)

  if (form.status === 'done') {
    return (
      <p className={`text-sm font-semibold ${dark ? 'text-white' : 'text-brand'}`}>
        Almost there! Please check your inbox and click the link to confirm your subscription.
        <span className={`block mt-1 font-normal ${dark ? 'text-white/80' : 'text-muted'}`}>
          Can't find it? Check your spam or promotions folder.
        </span>
      </p>
    )
  }

  return (
    <form onSubmit={form.handleSubmit} noValidate className="w-full max-w-md">
      <EmailField
        form={form}
        buttonText="Subscribe free"
        buttonClassName="rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow hover:bg-primary-dark"
      />
      <p className={`mt-2 text-xs ${dark ? 'text-white/80' : 'text-muted'}`}>One email a day. Unsubscribe any time.</p>
      <PrivacyNote dark={dark} className="!mt-1" />
    </form>
  )
}

export default function WordOfTheDay() {
  return (
    <section id="word-of-the-day" className="px-6 py-16 md:py-20 bg-mint/40">
      <div className="max-w-4xl mx-auto md:flex md:items-center md:gap-10">
        <div className="flex-1 mb-8 md:mb-0">
          <p className="text-xs font-bold uppercase tracking-wider text-brand mb-2">Free · Every day</p>
          <h2 className="section-title mb-3">Turkish Word of the Day</h2>
          <p className="text-muted mb-6">
            A new Turkish word or expression in your inbox every day, with real examples and a little tip from me. And
            it's free!
          </p>
          <WordSignup />
        </div>

        <div className="flex-1 max-w-sm mx-auto rounded-2xl border border-line bg-card p-6 shadow-lg rotate-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand">Turkish word of the day</p>
          <p lang="tr" className="mt-2 text-3xl font-extrabold text-brand">kolay gelsin</p>
          <span className="mt-2 inline-block rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-deep">
            A1 · Everyday expression
          </span>
          <p className="mt-4 text-sm text-ink">May it be easy for you. We say it to anyone who is working.</p>
          <div className="mt-3 border-l-4 border-primary pl-3">
            <p lang="tr" className="font-bold text-ink">Kolay gelsin, abi!</p>
            <p className="text-sm text-muted">Have a good day at work!</p>
          </div>
          <p className="mt-4 rounded-lg bg-cream px-3 py-2 text-xs text-ink">
            <b className="text-brand">Aylin's tip:</b> The answer is always “Sağ ol!”
          </p>
        </div>
      </div>
    </section>
  )
}
