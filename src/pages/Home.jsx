import { useEffect } from 'react'
import Header from '../components/Header'
import SoundFamiliar from '../components/SoundFamiliar'
import AboutTeaser from '../components/AboutTeaser'
import LessonsTeaser from '../components/LessonsTeaser'
import Testimonials from '../components/Testimonials'
import ResourcesTeaser from '../components/ResourcesTeaser'
import BlogPreview from '../components/BlogPreview'
import BookCta from '../components/BookCta'

const movedSections = {
  '#about': '/about',
  '#lessons': '/private-lessons',
  '#groups': '/group-classes',
  '#booking': '/book',
  '#trial': '/book#trial',
  '#guides': '/free-guides',
  '#book': '/books',
  '#conjugation': '/practice',
  '#word-of-the-day': '/practice',
  '#blog': '/blog',
}

export default function Home() {
  useEffect(() => {
    const { hash, search } = window.location
    const target = movedSections[hash]
    if (!target) return
    const [path, anchor] = target.split('#')
    window.location.replace(`${path}${search}${anchor ? `#${anchor}` : ''}`)
  }, [])

  return (
    <>
      <Header />
      <SoundFamiliar />
      <AboutTeaser />
      <LessonsTeaser />
      <Testimonials />
      <ResourcesTeaser />
      <BlogPreview />
      <BookCta />
    </>
  )
}
