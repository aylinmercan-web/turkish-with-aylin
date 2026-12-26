import { useEffect } from 'react'
import Header from '../components/Header'
import About from '../components/About'
import SoundFamiliar from '../components/SoundFamiliar'
import GroupClasses from '../components/GroupClasses'
import PrivateLessons from '../components/PrivateLessons'
import Testimonials from '../components/Testimonials'
import Book from '../components/Book'
import BlogPreview from '../components/BlogPreview'
import FreeGuides from '../components/FreeGuides'
import WordOfTheDay from '../components/WordOfTheDay'
import ConjugationPractice from '../components/ConjugationPractice'
import BookingSection from '../components/booking/BookingSection'

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView()
    }
  }, [])

  return (
    <>
      <Header />
      <SoundFamiliar />
      <About />
      <Testimonials />
      <PrivateLessons />
      <GroupClasses />
      <Book />
      <FreeGuides />
      <WordOfTheDay />
      <ConjugationPractice />
      <BlogPreview />
      <BookingSection />
    </>
  )
}
