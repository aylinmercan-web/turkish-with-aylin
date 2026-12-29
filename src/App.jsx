import Home from './pages/Home'
import Blog from './pages/Blog'
import Post from './pages/Post'
import CatCityAudio from './pages/CatCityAudio'
import Membership from './pages/Membership'
import LevelTest from './pages/LevelTest'
import LegalPage from './pages/LegalPage'
import Companies from './pages/Companies'
import ExamPrep from './pages/ExamPrep'
import Kids from './pages/Kids'
import ResourcePage from './pages/ResourcePage'
import { resourcePage } from './data/resources'
import { legalPageFor } from './data/legal'
import Nav from './components/Nav'
import Footer from './components/Footer'
import TrialBanner from './components/TrialBanner'
import BackToTop from './components/BackToTop'
import WhatsAppButton from './components/WhatsAppButton'
import { currentPath } from './utils/path'

function getPage() {
  const path = currentPath()
  if (path === '/blog') return <Blog />
  if (path === '/membership') return <Membership />
  if (path === '/level-test') return <LevelTest />
  if (path === '/turkish-for-companies') return <Companies />
  if (path === '/tys-tomer-exam') return <ExamPrep />
  if (path === '/turkish-for-kids') return <Kids />
  if (resourcePage(path)) return <ResourcePage page={resourcePage(path)} />
  if (path === '/cat-city/dinle') return <CatCityAudio />
  if (legalPageFor(path)) return <LegalPage page={legalPageFor(path)} />
  if (path.startsWith('/blog/')) return <Post slug={path.split('/')[2]} />
  return <Home />
}

function App() {
  return (
    <div>
      <Nav />
      {!['/cat-city/dinle', '/turkish-for-companies'].includes(currentPath()) && <TrialBanner />}
      {getPage()}
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  )
}

export default App
