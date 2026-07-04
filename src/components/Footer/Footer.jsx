import './Footer.css'

/**
 * Footer
 * Simple, quiet closing section with copyright info and quick links.
 * The year is computed automatically so it never goes stale.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-logo">
          <span className="navbar-logo-bracket">&lt;</span>
          Anna Tony
          <span className="navbar-logo-bracket">/&gt;</span>
        </a>

        <nav className="footer-links" aria-label="Footer">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer-copy">
          © {year} Anna Tony. Built with React &amp; Vite.
        </p>
      </div>
    </footer>
  )
}
