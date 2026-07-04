import './Loader.css'

/**
 * Loader
 * Full-screen loading animation shown briefly while the app mounts.
 * Styled like a terminal boot sequence to match the code-editor theme.
 */
export default function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader-window">
        <div className="loader-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <p className="loader-text">
          <span className="loader-prompt">$</span> booting portfolio<span className="loader-cursor">_</span>
        </p>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  )
}
