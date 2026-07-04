import { useEffect, useRef } from 'react'

/**
 * useReveal
 * Attaches an IntersectionObserver to a container ref and adds the
 * "is-visible" class to any descendant with the "reveal" class once
 * it scrolls into the viewport. This powers the fade-up animations
 * used across sections without re-running on every render.
 */
export default function useReveal() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const targets = container.classList.contains('reveal')
      ? [container, ...container.querySelectorAll('.reveal')]
      : [...container.querySelectorAll('.reveal')]

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return containerRef
}
