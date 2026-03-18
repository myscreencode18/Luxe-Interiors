import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouse = { x: 0, y: 0 }
    let ringPos = { x: 0, y: 0 }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      dot.style.left = `${e.clientX}px`
      dot.style.top = `${e.clientY}px`
    }

    const onEnterLink = () => {
      dot.style.width = '12px'
      dot.style.height = '12px'
      ring.style.width = '60px'
      ring.style.height = '60px'
      ring.style.borderColor = 'rgba(184,150,90,0.8)'
    }

    const onLeaveLink = () => {
      dot.style.width = '8px'
      dot.style.height = '8px'
      ring.style.width = '40px'
      ring.style.height = '40px'
      ring.style.borderColor = 'rgba(184,150,90,0.5)'
    }

    let animFrame
    const animateRing = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.12
      ringPos.y += (mouse.y - ringPos.y) * 0.12
      ring.style.left = `${ringPos.x}px`
      ring.style.top = `${ringPos.y}px`
      animFrame = requestAnimationFrame(animateRing)
    }
    animFrame = requestAnimationFrame(animateRing)

    const links = document.querySelectorAll('a, button, [data-cursor="pointer"]')
    links.forEach(el => { el.addEventListener('mouseenter', onEnterLink); el.addEventListener('mouseleave', onLeaveLink) })

    document.addEventListener('mousemove', onMove)
    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  )
}
