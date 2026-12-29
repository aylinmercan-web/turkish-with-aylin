export const resourcePages = [
  {
    path: '/free-guides',
    label: 'Free Guides',
    title: 'Free Turkish PDF Guides | Turkish with Aylin',
    description:
      'Free Turkish PDF guides by a native Turkish teacher: survival Turkish for expats, business Turkish phrases and a free sample of the Turkish case book.',
    teaser: 'Free PDFs for life in Türkiye, business Turkish and the Turkish cases.',
  },
  {
    path: '/practice',
    label: 'Practice',
    title: 'Free Turkish Practice: Verb Conjugation & Word of the Day | Turkish with Aylin',
    description:
      'Practise Turkish verb conjugation online for free and get a new Turkish word in your inbox every day.',
    teaser: 'Verb conjugation practice and a new Turkish word every day.',
  },
  {
    path: '/level-test',
    label: 'Level Test',
    teaser: '30 questions, 15 minutes. Find your level from A1 to C1.',
  },
  {
    path: '/books',
    label: 'My Books',
    title: 'Turkish Books by Aylin Mercan: Graded Readers & Case Workbook | Turkish with Aylin',
    description:
      'Turkish graded readers Cat City İstanbul (A1 and A2) and Hangi Durum Eki?, a workbook with 500 verbs and their cases, by Turkish teacher Aylin Mercan.',
    teaser: 'Graded readers and a workbook on the Turkish cases.',
  },
]

export const resourcePage = (path) => resourcePages.find((p) => p.path === path && p.title)
