import { useState, useEffect, useRef, useCallback } from 'react'
import dynamic from 'next/dynamic'
import StarCanvas from './StarCanvas'

const AuroraCanvas = dynamic(() => import('./AuroraCanvas'), { ssr: false })

const LETTERS = 'BEYOND'.split('')

export default function Hero() {
  const [vis, setVis] = useState(false)
  const [mx, setMx]   = useState(0)
  const [my, setMy]   = useState(0)
  const secRef = useRef(null)

  useEffect(() => { const t = setTimeout(() => setVis(true), 120); return () => clearTimeout(t) }, [])

  const onMouse = useCallback(e => {
    if (!secRef.current) return
    const r = secRef.current.getBoundingClientRect()
    setMx((e.clientX - r.left) / r.width  - 0.5)
    setMy((e.clientY - r.top)  / r.height - 0.5)
  }, [])

  return (
    <section id="hero" ref={secRef} onMouseMove={onMouse}
      style={{ position:'relative', height:'100vh', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <AuroraCanvas />
      <StarCanvas />
      {/* scan line */}
      <div style={{ position:'absolute',left:0,right:0,height:1,background:'rgba(79,195,247,.02)',zIndex:3,pointerEvents:'none',animation:'scan-down 12s linear infinite' }}/>
      {/* vignette */}
      <div style={{ position:'absolute',inset:0,zIndex:3,pointerEvents:'none',transition:'background .15s',
        background:`radial-gradient(ellipse at ${50+mx*10}% ${50+my*8}%,transparent 28%,rgba(2,4,8,.55) 100%)` }}/>
      {/* content */}
      <div style={{ position:'relative',zIndex:4,textAlign:'center',padding:'0 20px',maxWidth:1000,
        transform:`perspective(1400px) rotateX(${my*2}deg) rotateY(${mx*2.8}deg)`,transition:'transform .14s ease' }}>
        {/* label */}
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:16,marginBottom:28,
          opacity:vis?1:0,transform:vis?'none':'translateY(16px)',transition:'all .9s ease .15s' }}>
          <div style={{ height:1,width:42,background:'linear-gradient(90deg,transparent,var(--blue))' }}/>
          <span style={{ color:'rgba(79,195,247,.7)',fontSize:10,letterSpacing:'5px',fontWeight:500 }}>YOU WERE BORN FOR THIS</span>
          <div style={{ height:1,width:42,background:'linear-gradient(90deg,var(--blue),transparent)' }}/>
        </div>
        {/* BEYOND letters */}
        <div style={{ display:'flex',justifyContent:'center',lineHeight:.9,marginBottom:26 }}>
          {LETTERS.map((l, i) => (
            <span key={i} className="cinzel-deco" style={{
              fontSize:'clamp(60px,15vw,158px)', fontWeight:900,
              color:'transparent', display:'inline-block', letterSpacing:'.04em',
              backgroundImage:'linear-gradient(172deg,rgba(255,255,255,.96) 0%,rgba(79,195,247,.88) 46%,rgba(79,195,247,.5) 100%)',
              WebkitBackgroundClip:'text', backgroundClip:'text',
              opacity: vis ? 1 : 0, filter: vis ? 'none' : 'blur(14px)',
              animation: vis ? `letter-in .85s cubic-bezier(.16,1,.3,1) ${.3+i*.085}s both, breathe 6s ease-in-out ${i*.5}s infinite` : 'none',
            }}>{l}</span>
          ))}
        </div>
        {/* tagline */}
        <p style={{ color:'rgba(240,244,255,.52)',fontSize:'clamp(13px,1.7vw,17px)',fontStyle:'italic',
          letterSpacing:'.8px',fontWeight:300,marginBottom:48,
          opacity:vis?1:0,transform:vis?'none':'translateY(12px)',transition:'all .9s ease 1.15s' }}>
          The sky was never the limit. It was just the beginning.
        </p>
        {/* CTAs */}
        <div style={{ display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',
          opacity:vis?1:0,transform:vis?'none':'translateY(12px)',transition:'all .9s ease 1.45s' }}>
          <a href="#globe"><button className="btn-primary">Explore the Globe</button></a>
          <a href="#stories"><button className="btn-ghost">Read Stories</button></a>
        </div>
      </div>
      {/* bottom fade */}
      <div style={{ position:'absolute',bottom:0,left:0,right:0,height:'25%',background:'linear-gradient(0deg,var(--void),transparent)',zIndex:5,pointerEvents:'none' }}/>
      {/* scroll hint */}
      <div style={{ position:'absolute',bottom:30,left:'50%',transform:'translateX(-50%)',zIndex:5,textAlign:'center',
        opacity:vis?1:0,transition:'opacity 1s ease 2.1s',pointerEvents:'none' }}>
        <p style={{ color:'rgba(240,244,255,.24)',fontSize:9,letterSpacing:'4px',whiteSpace:'nowrap',marginBottom:8 }}>SCROLL TO EXPLORE</p>
        <div style={{ width:20,height:32,border:'1px solid rgba(79,195,247,.25)',borderRadius:10,margin:'0 auto',position:'relative',overflow:'hidden' }}>
          <div style={{ width:2,height:6,background:'var(--blue)',borderRadius:2,margin:'5px auto',boxShadow:'0 0 6px var(--blue)',animation:'scan-down 2.2s ease-in-out infinite' }}/>
        </div>
      </div>
    </section>
  )
}
