export default function PrivacyNote({ dark = false, className = '' }) {
  return (
    <p className={`mt-2 text-xs ${dark ? 'text-white/80' : 'text-muted'} ${className}`}>
      I’ll only use your details for what you asked. See the{' '}
      <a href="/privacy-policy" className="underline hover:opacity-80">
        Privacy Policy
      </a>
      .
    </p>
  )
}
