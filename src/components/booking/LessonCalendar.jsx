import { useEffect, useState } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'

const namespace = 'lessons'

const brandColors = {
  light: { 'cal-brand': '#0B5563' },
  dark: { 'cal-brand': '#F3DFA2' },
}

function currentTheme() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export default function LessonCalendar({ calLink, notes }) {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    setTheme(currentTheme())
    const observer = new MutationObserver(() => setTheme(currentTheme()))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    getCalApi({ namespace }).then((cal) => {
      cal('ui', { theme, cssVarsPerTheme: brandColors, hideEventTypeDetails: false, layout: 'month_view' })
    })
  }, [theme])

  return (
    <Cal
      key={`${calLink}-${theme}`}
      namespace={namespace}
      calLink={calLink}
      config={{ layout: 'month_view', theme, ...(notes && { notes }) }}
      style={{ width: '100%', minHeight: 560 }}
    />
  )
}
