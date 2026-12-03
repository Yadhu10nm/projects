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
  const [enquiry, setEnquiry] = useState({ project: '', package: '', version: 0 })

  function scrollToContact() {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'

    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ block: 'start', behavior })
    }, 50)
  }

  function handleEnquire(projectName) {
    setEnquiry((previous) => ({
      project: projectName || '',
      package: previous.package,
      version: previous.version + 1,
    }))
    setActiveProject(null)
    scrollToContact()
  }

  function handlePackageSelect(packageName) {
    setEnquiry((previous) => ({
      project: previous.project,
      package: packageName,
      version: previous.version + 1,
    }))
    scrollToContact()
  }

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
        <Projects onView={setActiveProject} onEnquire={handleEnquire} />
        <Included />
        <Process />
        <Pricing onSelect={handlePackageSelect} />
        <Faq />
        <Contact enquiry={enquiry} />
      </main>

      <Footer />

      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onEnquire={handleEnquire}
      />
    </>
  )
}
