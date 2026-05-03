import { useEffect } from 'react'

export default function Cursor() {
  // Bug fix: detect touch on mount, skip rendering cursor elements on mobile via CSS
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) {
      // Mobile: tap ripple only — no cursor DOM needed
      const onTouch = (e) => {
        const t = e.touches[0]
        const el = document.createElement('div')
        el.className = 'touch-ripple'
        el.style.cssText = `left:${t.clientX}px;top:${t.clientY}px`
        document.body.appendChild(el)
        setTimeout(() => el.remove(), 700)
      }
      document.addEventListener('touchstart', onTouch, { passive: true })
      return () => document.removeEventListener('touchstart', onTouch)
    }

    // Desktop: smooth magnetic cursor
    const dot  = document.querySelector('.cursor-dot')
    const ring = document.querySelector('.cursor-ring')
    if (!dot || !ring) return
    document.body.classList.add('has-cursor')

    let mx = -200, my = -200, rx = -200, ry = -200, raf

    const mv = e => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', mv)

    const tick = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      dot.style.transform  = `translate(${mx}px,${my}px) translate(-50%,-50%)`
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const over = e => { if (e.target.closest('button,a,input,textarea')) { dot.classList.add('hover'); ring.classList.add('hover') } }
    const out  = e => { if (e.target.closest('button,a,input,textarea')) { dot.classList.remove('hover'); ring.classList.remove('hover') } }
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout',  out)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', mv)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout',  out)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  // Bug fix: hide cursor dots on touch devices via CSS class on wrapper
  return (
    <>
      <div className="cursor-dot"  />
      <div className="cursor-ring" />
    </>
  )
}
