import Nav from './components/Nav'
import DotsStrip from './components/DotsStrip'
import ProjectFrame from './components/ProjectFrame'
import StackSection from './components/StackSection'
import Footer from './components/Footer'
import { useLang } from './context/LangContext'

export default function App() {
  const { lang } = useLang()

  return (
    <>
      <a href="#main" className="skipLink">
        {lang === 'EN' ? 'Skip to content' : 'Saltar para o conteúdo'}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <DotsStrip />
        <ProjectFrame />
        <StackSection />
      </main>
      <Footer />
    </>
  )
}
