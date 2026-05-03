import { useEffect, useRef } from 'react'

export default function StarCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let sy = 0
    const onScroll = () => { sy = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight }
    resize(); window.addEventListener('resize', resize)
    const stars = Array.from({length:180}, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random()*1.3+0.2,
      ph: Math.random()*Math.PI*2,
      sp: Math.random()*.012+.003,
    }))
    let t=0, raf
    const draw = () => {
      t+=.008; ctx.clearRect(0,0,cv.width,cv.height)
      const off = sy * .04
      stars.forEach(s => {
        const op = .14+.44*Math.abs(Math.sin(t*s.sp*20+s.ph))
        const sx = s.x*cv.width
        let sy2 = (s.y*cv.height - off) % cv.height
        if (sy2<0) sy2+=cv.height
        ctx.beginPath(); ctx.arc(sx,sy2,s.r,0,Math.PI*2)
        ctx.fillStyle = `rgba(240,244,255,${op.toFixed(2)})`;ctx.fill()
        if (s.r>1.0) {
          ctx.save(); ctx.globalAlpha=op*.3; ctx.strokeStyle='rgba(240,244,255,1)'; ctx.lineWidth=.4
          ctx.beginPath(); ctx.moveTo(sx-s.r*3,sy2); ctx.lineTo(sx+s.r*3,sy2)
          ctx.moveTo(sx,sy2-s.r*3); ctx.lineTo(sx,sy2+s.r*3); ctx.stroke(); ctx.restore()
        }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll',onScroll); window.removeEventListener('resize',resize) }
  },[])
  return <canvas ref={ref} style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:2,mixBlendMode:'screen',pointerEvents:'none'}}/>
}
