import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Included from './components/Included'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectDialog from './components/ProjectDialog'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-16 focus:z-50 focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Projects onView={setActiveProject} />
        <Included />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      <Footer />

      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}
