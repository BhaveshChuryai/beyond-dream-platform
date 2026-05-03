// src/hooks/index.js
import { useEffect, useRef, useState, useCallback } from 'react'

/* ── LENIS SMOOTH SCROLL ─────────────────────────────── */
export function useLenis() {
  useEffect(() => {
    let lenis
    async function init() {
      try {
        const { default: Lenis } = await import('@studio-freight/lenis')
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smooth: true,
          smoothTouch: false,
          touchMultiplier: 2,
        })
        function raf(time) {
          lenis.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)
      } catch (e) {
        document.documentElement.style.scrollBehavior = 'smooth'
      }
    }
    init()
    return () => { if (lenis) lenis.destroy() }
  }, [])
}

/* ── CURSOR (desktop magnetic + mobile touch ripple) ─── */
export function useCursor() {
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) {
      const onTouch = (e) => {
        const touch = e.touches[0]
        const ripple = document.createElement('div')
        ripple.className = 'touch-ripple'
        ripple.style.left = touch.clientX + 'px'
        ripple.style.top  = touch.clientY + 'px'
        document.body.appendChild(ripple)
        setTimeout(() => ripple.remove(), 700)
      }
      document.addEventListener('touchstart', onTouch, { passive: true })
      return () => document.removeEventListener('touchstart', onTouch)
    }

    const dot  = document.querySelector('.cursor-dot')
    const ring = document.querySelector('.cursor-ring')
    if (!dot || !ring) return

    document.body.classList.add('has-cursor')
    let mx = -200, my = -200, rx = -200, ry = -200
    let raf

    const onMove = (e) => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', onMove)

    const tick = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      dot.style.transform  = `translate(${mx}px,${my}px) translate(-50%,-50%)`
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onOver = (e) => {
      if (e.target.matches('button,a,input,textarea,[role="button"]')) {
        dot.classList.add('hover'); ring.classList.add('hover')
      }
    }
    const onOut = (e) => {
      if (e.target.matches('button,a,input,textarea,[role="button"]')) {
        dot.classList.remove('hover'); ring.classList.remove('hover')
      }
    }
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout',  onOut)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout',  onOut)
      document.body.classList.remove('has-cursor')
    }
  }, [])
}

/* ── INTERSECTION OBSERVER REVEAL ────────────────────── */
// Bug fix: use MutationObserver to catch dynamically-loaded elements (e.g. Globe via dynamic import)
export function useReveal() {
  useEffect(() => {
    const observe = (el) => {
      obs.observe(el)
    }

    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.07 }
    )

    // Observe existing elements
    document.querySelectorAll('.reveal').forEach(observe)

    // Watch for dynamically added .reveal elements (Globe, etc.)
    const mut = new MutationObserver((mutations) => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType !== 1) return
          if (node.classList?.contains('reveal')) observe(node)
          node.querySelectorAll?.('.reveal').forEach(observe)
        })
      })
    })
    mut.observe(document.body, { childList: true, subtree: true })

    return () => { obs.disconnect(); mut.disconnect() }
  }, [])
}

/* ── ANIMATED COUNTER ────────────────────────────────── */
export function useCounter(target, duration = 2400) {
  const [value, setValue]     = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const step = target / (duration / 16)
    let cur = 0
    const id = setInterval(() => {
      cur += step
      if (cur >= target) { setValue(target); clearInterval(id) }
      else setValue(Math.floor(cur))
    }, 16)
    return () => clearInterval(id)
  }, [started, target, duration])

  return [value, ref]
}

/* ── SCROLL PROGRESS ─────────────────────────────────── */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight) * 100 || 0
      setProgress(pct)
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { progress, scrolled }
}

/* ── ACTIVE SECTION ──────────────────────────────────── */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.4 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return active
}

/* ── 3D TILT ─────────────────────────────────────────── */
export function useTilt(strength = 12) {
  const ref = useRef(null)

  const onMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    ref.current.style.transform = `perspective(700px) rotateX(${-y*strength}deg) rotateY(${x*strength}deg) scale(1.03) translateZ(6px)`
  }, [strength])

  const onLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = ''
  }, [])

  return { ref, onMouseMove: onMove, onMouseLeave: onLeave }
}
