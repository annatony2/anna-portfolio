import useScrollPosition from '../../hooks/useScrollPosition'
import './ScrollToTop.css'

/**
 * ScrollToTop
 * A floating button that fades in once the user has scrolled down
 * the page, and smoothly scrolls back to the top when clicked.
 */
export default function ScrollToTop() {
  const scrollY = useScrollPosition()
  const isVisible = scrollY > 480

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      className={`scroll-to-top ${isVisible ? 'scroll-to-top--visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll back to top"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 19V5m0 0l-6 6m6-6l6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
