export default function EmailField({ form, buttonText, buttonClassName = 'btn-primary' }) {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={form.email}
          onChange={form.changeEmail}
          placeholder="you@example.com"
          aria-label="Email"
          className="field-input"
        />
        <button
          type="submit"
          disabled={form.status === 'sending'}
          className={`${buttonClassName} whitespace-nowrap disabled:opacity-60`}
        >
          {buttonText}
        </button>
      </div>
      {form.status === 'invalid' && <p className="field-error">Please enter a valid email address.</p>}
      {form.status === 'error' && <p className="field-error">Something went wrong. Please try again.</p>}
    </>
  )
}
