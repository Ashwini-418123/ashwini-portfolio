import { useCallback, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import ResumeModal from './components/ResumeModal'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const closeProject = useCallback(() => setSelectedProject(null), [])
  const closeResume = useCallback(() => setResumeOpen(false), [])

  return (
    <div className="app">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <Projects onOpenProject={setSelectedProject} />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={closeProject} />
      <ResumeModal open={resumeOpen} onClose={closeResume} />
    </div>
  )
}

export default App
