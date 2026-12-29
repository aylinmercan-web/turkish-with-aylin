import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import posts from './data/posts'
import { blogMeta } from './pages/Blog'
import { catCityAudioMeta } from './pages/CatCityAudio'
import { membershipMeta } from './pages/Membership'
import { levelTestMeta } from './pages/LevelTest'
import { legalPages } from './data/legal'
import { companiesMeta } from './data/companies'
import { examMeta } from './data/examPrep'
import { kidsMeta } from './data/kids'
import { resourcePages } from './data/resources'

export const siteUrl = 'https://turkishwithaylin.com'

export const pages = [
  {
    path: '/',
    title: 'Turkish with Aylin | Online Turkish Lessons',
    description:
      'Online Turkish lessons with Aylin Mercan, a qualified native teacher since 2016. Build confidence and fluency, and read Cat City İstanbul, an A1 Turkish reader.',
  },
  { path: '/blog', ...blogMeta },
  { path: '/membership', ...membershipMeta },
  { path: '/level-test', ...levelTestMeta },
  { path: '/turkish-for-companies', ...companiesMeta },
  { path: '/tys-tomer-exam', ...examMeta },
  { path: '/turkish-for-kids', ...kidsMeta },
  ...resourcePages.filter((p) => p.title).map(({ path, title, description }) => ({ path, title, description })),
  { path: '/cat-city/dinle', ...catCityAudioMeta, noindex: true },
  ...legalPages.map((p) => ({ path: p.path, title: `${p.title} | Turkish with Aylin`, description: p.description })),
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    title: `${p.seoTitle || `${p.title} (${p.titleEn})`} | Turkish with Aylin`,
    description: p.summary,
  })),
]

export function render(path) {
  globalThis.__PAGE_PATH__ = path
  return renderToString(<App />)
}
