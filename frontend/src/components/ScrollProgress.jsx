import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollProgress() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    let frame
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight
        if (ref.current) ref.current.style.transform = `scaleX(${total > 0 ? Math.min(1, window.scrollY / total) : 0})`
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [pathname])
  return <div className="reading-progress" ref={ref} aria-hidden="true" />
}
