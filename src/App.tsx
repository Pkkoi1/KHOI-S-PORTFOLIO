import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorEffects from './components/CursorEffects'
import { useEffect } from 'react'
import ScrollToTop from './components/ScrollToTop'

function App() {
  useEffect(() => {
    const blockDevToolsShortcut = (event: KeyboardEvent) => {
      if (event.key === 'F12') {
        event.preventDefault()
        event.stopPropagation()
      }
    }
    window.addEventListener('keydown', blockDevToolsShortcut)
    return () => window.removeEventListener('keydown', blockDevToolsShortcut)
  }, [])

  return (
    <div className="app">
      <CursorEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
