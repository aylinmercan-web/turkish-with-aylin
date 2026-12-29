import { useEffect } from 'react'
import { setPageMeta } from '../utils/meta'
import SoundFamiliar from '../components/SoundFamiliar'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import PrivateLessons from '../components/PrivateLessons'
import GroupClasses from '../components/GroupClasses'
import BookingSection from '../components/booking/BookingSection'
import FreeGuides from '../components/FreeGuides'
import WordOfTheDay from '../components/WordOfTheDay'
import ConjugationPractice from '../components/ConjugationPractice'
import Book from '../components/Book'

const sections = {
  '/about': [SoundFamiliar, About, Testimonials],
  '/private-lessons': [PrivateLessons],
  '/group-classes': [GroupClasses],
  '/book': [BookingSection],
  '/free-guides': [FreeGuides],
  '/practice': [ConjugationPractice, WordOfTheDay],
  '/books': [Book],
}

export default function SectionPage({ page }) {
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
