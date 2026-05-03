import { useState } from 'react'
import { useScrollProgress } from '../hooks'

// Bug fix: added missing Quotes and Community nav links
const LINKS = [
  { label: 'Home',       href: '#hero'      },
  { label: 'Globe',      href: '#globe'     },
  { label: 'Stories',    href: '#stories'   },
  { label: 'Your Dream', href: '#dreams'    },
  { label: 'The Wall',   href: '#wall'      },
  { label: 'Quotes',     href: '#quotes'    },
  { label: 'Info',       href: '#info'      },
  { label: 'Community',  href: '#community' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrolled } = useScrollProgress()

  return (
    <>
      <header style={{
        position:'fixed',top:0,left:0,right:0,zIndex:500,height:66,
        display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 5%',
        background: scrolled ? 'rgba(2,4,8,.93)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(160%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,.05)' : 'none',
        transition: 'all .5s ease',
      }}>
        <a href="#hero" style={{textDecoration:'none'}}>
          <span className="cinzel" style={{fontSize:18,fontWeight:700,letterSpacing:8,color:'var(--blue)',textShadow:'0 2px 20px rgba(79,195,247,.22)'}}>BEYOND</span>
        </a>

        {/* Desktop */}
        <nav className="desktop-nav" style={{display:'flex',gap:20,alignItems:'center'}}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{color:'rgba(240,244,255,.5)',fontSize:10,letterSpacing:'2.5px',textTransform:'uppercase',fontWeight:500,position:'relative',transition:'color .3s'}}
              onMouseEnter={e=>{e.target.style.color='var(--blue)'}}
              onMouseLeave={e=>{e.target.style.color='rgba(240,244,255,.5)'}}>
              {l.label}
            </a>
          ))}
          <a href="#dreams" className="btn-aurora">Share My Dream</a>
        </nav>

        {/* Mobile hamburger */}
        <button className="mob-btn" onClick={() => setOpen(o => !o)}
          style={{background:'none',border:'none',flexDirection:'column',gap:5,padding:4,cursor:'pointer'}}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              display:'block',height:'1.5px',borderRadius:2,background:'var(--blue)',transition:'all .3s',
              width: i===1?(open?0:16):24,
              transform: open&&i===0?'rotate(45deg) translate(5px,7px)':open&&i===2?'rotate(-45deg) translate(5px,-7px)':'none',
              opacity: open&&i===1?0:1,
            }}/>
          ))}
        </button>

        {/* Mobile menu */}
        {open && (
          <div className="mob-menu open glass" style={{position:'absolute',top:66,left:0,right:0,padding:'22px 5%',flexDirection:'column',gap:18}}>
            {LINKS.map(l => (
              <a key={l.href} href={l.href} style={{color:'rgba(240,244,255,.5)',fontSize:15,letterSpacing:'2px',textTransform:'uppercase'}} onClick={()=>setOpen(false)}>{l.label}</a>
            ))}
            <a href="#dreams" className="btn-aurora" style={{alignSelf:'flex-start'}} onClick={()=>setOpen(false)}>Share My Dream</a>
          </div>
        )}
      </header>

      {/* Scroll progress bar */}
      <ScrollBar />
    </>
  )
}

function ScrollBar() {
  const { progress } = useScrollProgress()
  return <div className="scroll-prog" style={{width:`${progress}%`}} />
}
