import { useEffect, useRef, useState, useCallback } from 'react'

export function useScrollOpacity() {
  const [opacity, setOpacity] = useState(1) // Start visible to avoid flash
  const elementRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const lastScrollY = useRef(0)

  const handleScroll = useCallback(() => {
    // Skip if scroll position hasn't changed significantly
    if (Math.abs(window.scrollY - lastScrollY.current) < 5) return
    lastScrollY.current = window.scrollY

    if (rafRef.current) return // Already scheduled

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      if (!elementRef.current) return

      const element = elementRef.current
      const elementTop = element.getBoundingClientRect().top
      const windowHeight = window.innerHeight

      // Simplified calculation
      const elementPosition = elementTop + window.scrollY
      const scrollPosition = window.scrollY
      const relativeScroll = scrollPosition - (elementPosition - windowHeight)
      const calculatedOpacity = Math.min(1, Math.max(0.3, relativeScroll / (windowHeight * 0.4)))

      setOpacity(calculatedOpacity)
    })
  }, [])

  useEffect(() => {
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [handleScroll])

  return { opacity, elementRef }
}
