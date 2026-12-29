import { useEffect } from 'react'
import { setPageMeta } from '../utils/meta'
import FreeGuides from '../components/FreeGuides'
import WordOfTheDay from '../components/WordOfTheDay'
import ConjugationPractice from '../components/ConjugationPractice'
import Book from '../components/Book'

const sections = {
  '/free-guides': [FreeGuides],
  '/practice': [ConjugationPractice, WordOfTheDay],
  '/books': [Book],
}

export default function ResourcePage({ page }) {
  useEffect(() => {
    setPageMeta(page.title, page.description)
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
  }, [page])

  return (
    <main>
      {sections[page.path].map((Section, i) => (
        <Section key={i} />
      ))}
    </main>
  )
}
