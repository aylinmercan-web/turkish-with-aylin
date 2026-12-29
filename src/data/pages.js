import { resourcePages } from './resources'

export const sectionPages = [
  {
    path: '/about',
    title: 'About Aylin Mercan | Native Turkish Teacher | Turkish with Aylin',
    description:
      'Meet Aylin Mercan, a qualified native Turkish teacher and communication coach. Interactive online lessons focused on speaking, and what her students say.',
  },
  {
    path: '/private-lessons',
    title: 'Private Online Turkish Lessons (1-to-1) | Turkish with Aylin',
    description:
      'One-to-one online Turkish lessons with a native teacher, planned around your goals: speaking, grammar, exams or conversation. Book a free trial lesson.',
  },
  {
    path: '/group-classes',
    title: 'Online Turkish Group Classes & Conversation Club | Turkish with Aylin',
    description:
      'Small online Turkish group classes for A1 and A2, a weekly conversation club and a TYS & TÖMER exam camp with a native Turkish teacher.',
  },
  {
    path: '/book',
    title: 'Book a Turkish Lesson | Free Trial | Turkish with Aylin',
    description:
      'Book a free 25-minute trial lesson or a private online Turkish lesson. Free slots are shown in your own time zone.',
  },
  ...resourcePages.filter((p) => p.title),
]

export const sectionPage = (path) => sectionPages.find((p) => p.path === path)
