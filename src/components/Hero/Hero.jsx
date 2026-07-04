import { useEffect, useState } from 'react'
import './Hero.css'

const ROLES = ['Frontend Developer', 'React Learner', 'CS Engineering Student', 'Problem Solver']

/**
 * Hero
 * The page's thesis statement, styled as a code editor window.
 * A small typewriter effect cycles through Anna's roles inside a
 * mock "profile.js" file to reinforce the developer identity.
 */
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter effect: types out each role, pauses, deletes, moves to next
  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    const typingSpeed = isDeleting ? 40 : 90
    const pauseAtEnd = 1400

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayedText.length + 1)
        setDisplayedText(next)
        if (next === currentRole) {
          setTimeout(() => setIsDeleting(true), pauseAtEnd)
        }
      } else {
        const next = currentRole.slice(0, displayedText.length - 1)
        setDisplayedText(next)
        if (next === '') {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % ROLES.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayedText, isDeleting, roleIndex])

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="hero-greeting">Hi, my name is</p>
          <h1 className="hero-name">Anna Tony</h1>
          <h2 className="hero-role">
            I build things for the <span className="highlight">web</span>.
          </h2>
          <p className="hero-description">
            I'm a Computer Science Engineering student who enjoys turning ideas into clean,
            responsive interfaces. Currently sharpening my React skills and exploring modern
            frontend development, one project at a time.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>
        </div>

        {/* Signature element: a mock code-editor window */}
        <div className="hero-editor reveal">
          <div className="editor-window glass-panel">
            <div className="editor-titlebar">
              <div className="editor-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="editor-filename">profile.js</span>
            </div>
            <div className="editor-body">
              <pre className="editor-code">
                <span className="line"><span className="tok-keyword">const</span> <span className="tok-var">developer</span> = {'{'}</span>
                <span className="line indent"><span className="tok-prop">name</span>: <span className="tok-string">'Anna Tony'</span>,</span>
                <span className="line indent"><span className="tok-prop">education</span>: <span className="tok-string">'B.Tech CSE'</span>,</span>
                <span className="line indent"><span className="tok-prop">role</span>: <span className="tok-string">'{displayedText}<span className="typewriter-cursor">|</span>'</span>,</span>
                <span className="line indent"><span className="tok-prop">learning</span>: <span className="tok-string">'React.js'</span>,</span>
                <span className="line indent"><span className="tok-prop">available</span>: <span className="tok-keyword">true</span></span>
                <span className="line">{'}'}<span className="tok-punct">;</span></span>
              </pre>
            </div>
          </div>
          <div className="hero-glow" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span>Scroll</span>
      </a>
    </section>
  )
}
