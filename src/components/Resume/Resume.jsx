import useReveal from '../../hooks/useReveal'
import './Resume.css'

/**
 * Resume
 * A focused call-to-action section for downloading the resume.
 * The href points to a placeholder PDF in /public — replace
 * public/resume.pdf with the real file when it's ready.
 */
export default function Resume() {
  const containerRef = useReveal()

  return (
    <section id="resume" className="section resume" ref={containerRef}>
      <div className="container">
        <div className="resume-panel glass-panel reveal">
          <div className="resume-text">
            <span className="section-eyebrow">04. Resume</span>
            <h2 className="section-title">
              Want the <span className="highlight">full picture?</span>
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Download my resume for a complete overview of my education, skills, and project
              experience.
            </p>
          </div>
          <a href="/resume.pdf" download className="btn btn-primary resume-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
