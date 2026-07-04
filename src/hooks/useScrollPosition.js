import { useEffect, useState } from 'react'

/**
 * useScrollPosition
 * Tracks the current vertical scroll position of the window.
 * Used for the sticky navbar's "scrolled" state and the
 * scroll-to-top button's visibility.
 */
export default function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)

    // Set initial value in case the page loads mid-scroll (e.g. refresh)
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}
