import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function SmoothScroll() {
  const { pathname } = useLocation()

  useEffect(() => {
    let lenis
    const initLenis = async () => {
      try {
        const Lenis = (await import('lenis')).default
        lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), orientation: 'vertical', smoothWheel: true })
        const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
        requestAnimationFrame(raf)
      } catch (e) { /* fallback to native scroll */ }
    }
    initLenis()
    return () => { if (lenis) lenis.destroy() }
  }, [pathname])

  return null
}
