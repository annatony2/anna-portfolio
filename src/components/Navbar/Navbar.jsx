import { useEffect, useState } from 'react'
import useScrollPosition from '../../hooks/useScrollPosition'
import './Navbar.css'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Navbar
 * Sticky navigation bar that becomes a frosted-glass pill once the
 * page is scrolled, highlights the section currently in view, and
 * collapses into a hamburger menu on smaller screens.
 */
export default function Navbar() {
  const scrollY = useScrollPosition()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const isScrolled = scrollY > 20

  // Scroll-spy: highlight the nav link for the section currently on screen
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu whenever the route/section changes
  const handleLinkClick = () => setIsMenuOpen(false)

  // Prevent background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" onClick={handleLinkClick}>
          <span className="navbar-logo-bracket">&lt;</span>
          Anna Tony
          <span className="navbar-logo-bracket">/&gt;</span>
        </a>

        <nav className="navbar-links navbar-links--desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar-link ${activeSection === link.id ? 'navbar-link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary btn-sm navbar-cta">
          Let's Talk
        </a>

        <button
          className={`hamburger ${isMenuOpen ? 'hamburger--open' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <nav
        className={`navbar-links navbar-links--mobile ${isMenuOpen ? 'navbar-links--mobile-open' : ''}`}
        aria-label="Mobile"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`navbar-link ${activeSection === link.id ? 'navbar-link--active' : ''}`}
            onClick={handleLinkClick}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-primary btn-sm" onClick={handleLinkClick}>
          Let's Talk
        </a>
      </nav>
    </header>
  )
}
