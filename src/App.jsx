import { useEffect, useState } from 'react'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Resume from './components/Resume/Resume'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import './App.css'

/**
 * App
 * Top-level component that composes every section of the one-page
 * portfolio in order, plus the loader and scroll-to-top utilities
 * that live outside the normal document flow.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  // Show the boot-style loader briefly on first mount, then reveal the site.
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isLoading && <Loader />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
