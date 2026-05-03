import { useState, useCallback } from 'react'
import Particles from './Particles'
import { useTilt, useCounter } from '../hooks'
import { STORIES, STORY_TAGS, QUOTES, WALL_NOTES, ROADMAP, IDEAS } from '../data'

/* ── TILT CARD ─────────────────────────────────────────────────── */
export function TiltCard({ children, style }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(11)
  return <div ref={ref} className="tilt" onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} style={style}>{children}</div>
}

/* ── SEC LABEL ─────────────────────────────────────────────────── */
export function SecLabel({ color, children }) {
  return (
    <div className="sec-label">
      <div className="line" style={{ background:`linear-gradient(90deg,transparent,${color})` }}/>
      <span className="text" style={{ color }}>{children}</span>
      <div className="line" style={{ background:`linear-gradient(90deg,${color},transparent)` }}/>
    </div>
  )
}

/* ── STORIES ───────────────────────────────────────────────────── */
export function Stories() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? STORIES : STORIES.filter(s => s.tag === filter)

  return (
    <section id="stories" className="reveal" style={{ padding:'100px 5%',position:'relative',overflow:'hidden',background:'linear-gradient(180deg,var(--void),rgba(4,6,14,1))' }}>
      <Particles n={12}/>
      <div style={{ position:'relative',zIndex:2,maxWidth:1200,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:60 }}>
          <SecLabel color="var(--violet)">DREAM STORIES</SecLabel>
          <h2 className="cinzel" style={{ fontSize:'clamp(24px,4vw,50px)',color:'var(--star)',marginBottom:14,lineHeight:1.15 }}>
            Stories That<br/>
            <span style={{ color:'transparent',backgroundImage:'linear-gradient(90deg,var(--violet),var(--pink))',WebkitBackgroundClip:'text',backgroundClip:'text' }}>Rewrote History</span>
          </h2>
          <div style={{ display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap',marginTop:26 }}>
            {STORY_TAGS.map(t => (
              <button key={t} className={`btn-tag${filter===t?' active':''}`} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(316px,1fr))',gap:22 }}>
          {visible.map(s => (
            <TiltCard key={s.name} style={{ borderRadius:8,overflow:'hidden',background:'rgba(4,6,16,.9)',border:'1px solid rgba(255,255,255,.05)',boxShadow:'0 4px 24px rgba(0,0,0,.4)' }}>
              <div style={{ height:3,background:`linear-gradient(90deg,${s.accent},${s.accent}44,transparent)` }}/>
              <div style={{ padding:'26px 28px',position:'relative' }}>
                <div style={{ position:'absolute',top:0,right:0,width:'55%',height:'55%',background:`radial-gradient(circle at top right,${s.accent}06,transparent 65%)`,pointerEvents:'none' }}/>
                <div style={{ fontSize:25,marginBottom:13 }}>{s.emoji}</div>
                <div style={{ height:1,background:`linear-gradient(90deg,${s.accent}22,transparent)`,marginBottom:15 }}/>
                <p style={{ color:'rgba(240,244,255,.62)',fontSize:13.5,lineHeight:1.8,fontStyle:'italic',marginBottom:16 }}>"{s.quote}"</p>
                <p style={{ color:s.accent,fontWeight:600,fontSize:15,marginBottom:7 }}>{s.name}</p>
                <p style={{ color:'rgba(240,244,255,.4)',fontSize:13,lineHeight:1.7,marginBottom:16 }}>{s.bio}</p>
                <span style={{ padding:'4px 12px',borderRadius:2,border:`1px solid ${s.accent}33`,color:s.accent,fontSize:10,letterSpacing:'1.5px',textTransform:'uppercase' }}>{s.tag}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── AI DREAM ──────────────────────────────────────────────────── */
export function DreamSection() {
  const [dream,   setDream]   = useState('')
  const [resp,    setResp]    = useState('')
  const [typed,   setTyped]   = useState('')
  const [loading, setLoading] = useState(false)
  const [saved,   setSaved]   = useState(false)

  const ignite = async () => {
    if (!dream.trim() || loading) return
    setLoading(true); setResp(''); setTyped(''); setSaved(false)
    try {
      // Bug fix: call server-side API route instead of exposing Anthropic API key in browser
      const res = await fetch('/api/dream', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ dream })
      })
      const data = await res.json()
      const full = data.text ?? 'The universe heard you. Start now. 🔥'
      setResp(full)
      let i = 0
      const iv = setInterval(() => { i++; setTyped(full.slice(0,i)); if(i>=full.length) clearInterval(iv) }, 13)
    } catch {
      const fb = `✦ AFFIRMATION\nThe universe doesn't plant dreams in people who weren't built to carry them.\nYou are not too late. You are exactly on time.\n\n⚡ THIS WEEK — 3 BOLD MOVES\n1. Write your dream in one sentence. Place it where you'll see it every morning.\n2. Find one person who achieved something close — study their first three steps.\n3. Do the one thing you've been postponing. Today. Imperfectly.\n\n🌟 COSMIC ECHO\n"The secret of getting ahead is getting started." — Mark Twain`
      setResp(fb); setTyped(fb)
    }
    setLoading(false)
  }

  return (
    <section id="dreams" className="reveal" style={{ minHeight:'100vh',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',padding:'100px 5%',overflow:'hidden',background:'var(--void)' }}>
      <div style={{ position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:'80vw',height:'80vw',maxWidth:900,background:'radial-gradient(circle,rgba(155,93,229,.03),rgba(0,255,178,.015) 45%,transparent 68%)',borderRadius:'50%',pointerEvents:'none',zIndex:1 }}/>
      <Particles n={35}/>
      <div style={{ position:'relative',zIndex:2,maxWidth:720,width:'100%',textAlign:'center' }}>
        <SecLabel color="var(--teal)">AI POWERED · CLAUDE</SecLabel>
        <h2 className="cinzel" style={{ fontSize:'clamp(28px,5vw,54px)',color:'var(--star)',marginBottom:12,lineHeight:1.1 }}>
          What Is Your<br/>
          <span style={{ color:'transparent',backgroundImage:'linear-gradient(135deg,var(--teal),var(--violet))',WebkitBackgroundClip:'text',backgroundClip:'text' }}>Dream?</span>
        </h2>
        <p style={{ color:'var(--dim)',marginBottom:40,fontSize:15,fontStyle:'italic',fontWeight:300 }}>Type it. Own it. The universe is listening.</p>
        <div style={{ position:'relative',marginBottom:24 }}>
          <textarea className="dream-ta" value={dream} onChange={e=>setDream(e.target.value)}
            placeholder={"I dream of becoming the first in my family to...\nI want to build something that changes the world...\nI will create a future where..."} rows={5}/>
          {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v,h],i)=>(
            <div key={i} style={{ position:'absolute',[v]:10,[h]:10,width:13,height:13,
              borderTop:   v==='top'   ?'1px solid rgba(0,255,178,.35)':'none',
              borderBottom:v==='bottom'?'1px solid rgba(0,255,178,.35)':'none',
              borderLeft:  h==='left'  ?'1px solid rgba(0,255,178,.35)':'none',
              borderRight: h==='right' ?'1px solid rgba(0,255,178,.35)':'none',
              pointerEvents:'none' }}/>
          ))}
        </div>
        <button className="btn-ignite" onClick={ignite} disabled={loading || !dream.trim()}>
          {loading ? '⚡ Igniting...' : 'Ignite My Dream 🔥'}
        </button>

        {(loading || resp) && (
          <div className="glass-teal" style={{ marginTop:40,padding:'32px 34px',borderRadius:8,boxShadow:'0 0 60px rgba(0,255,178,.06),0 40px 80px rgba(0,0,0,.5)',textAlign:'left',position:'relative',overflow:'hidden' }}>
            <div style={{ position:'absolute',top:0,left:0,right:0,height:1,background:'linear-gradient(90deg,transparent,var(--teal),var(--violet),var(--gold),transparent)',backgroundSize:'200%',animation:'shim 4s linear infinite' }}/>
            {loading && !resp ? (
              <div>{[90,72,83,56,76,48,62].map((w,i)=><div key={i} className="shim" style={{ width:w+'%',animationDelay:i*.11+'s' }}/>)}</div>
            ) : (
              <>
                <pre style={{ color:'rgba(240,244,255,.9)',fontSize:14.5,lineHeight:1.95,whiteSpace:'pre-wrap',fontFamily:"'DM Sans',sans-serif" }}>
                  {typed}{typed.length < resp.length && <span style={{ borderRight:'2px solid var(--teal)',marginLeft:1 }}>&nbsp;</span>}
                </pre>
                {typed === resp && typed.length > 0 && (
                  <div style={{ marginTop:22,display:'flex',gap:12,flexWrap:'wrap' }}>
                    <button className="btn-ghost" style={{ fontSize:11,padding:'10px 20px' }} onClick={()=>{
                      // Bug fix: actually persist dream to localStorage
                      try {
                        const saved_dreams = JSON.parse(localStorage.getItem('beyond_dreams') || '[]')
                        saved_dreams.unshift({ dream, response: resp, date: new Date().toISOString() })
                        localStorage.setItem('beyond_dreams', JSON.stringify(saved_dreams.slice(0,20)))
                      } catch(e) {}
                      setSaved(true)
                    }}>
                      {saved ? '✓ Captured!' : '📌 Save Dream'}
                    </button>
                    <button className="btn-ghost" style={{ fontSize:11,padding:'10px 20px' }} onClick={()=>{setDream('');setResp('');setTyped('');setSaved(false)}}>↺ New Dream</button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ── DREAM WALL ────────────────────────────────────────────────── */
const NOTE_COLORS = ['#FFB347','#00FFB2','#9B5DE5','#FF6B9D']
const NOTE_ROTS   = ['-2deg','-1deg','.5deg','1.5deg','2deg','-1.5deg']

export function DreamWall() {
  const [notes,  setNotes]  = useState(WALL_NOTES.map(n=>({...n})))
  const [modal,  setModal]  = useState(false)
  const [newD,   setNewD]   = useState('')
  const [newN,   setNewN]   = useState('')

  const fire = (id) => setNotes(p => p.map(n => n.id===id ? {...n,fires:n.fires+1} : n))
  const add  = () => {
    if (!newD.trim()) return
    setNotes(p => [...p, { id:Date.now(), text:newD, name:newN.trim()||'Anonymous',
      color: NOTE_COLORS[Math.floor(Math.random()*NOTE_COLORS.length)],
      fires:1, rotate: NOTE_ROTS[Math.floor(Math.random()*NOTE_ROTS.length)] }])
    setNewD(''); setNewN(''); setModal(false)
  }

  return (
    <section id="wall" className="reveal" style={{ padding:'100px 5%',position:'relative',overflow:'hidden',background:'linear-gradient(180deg,rgba(4,6,14,1),var(--void))' }}>
      <Particles n={10}/>
      <div style={{ position:'relative',zIndex:2,maxWidth:1200,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:56 }}>
          <SecLabel color="var(--gold)">THE DREAM WALL</SecLabel>
          <h2 className="cinzel" style={{ fontSize:'clamp(22px,4vw,48px)',color:'var(--star)',marginBottom:14,lineHeight:1.15 }}>
            You Are Not Alone<br/>
            <span style={{ color:'transparent',backgroundImage:'linear-gradient(90deg,var(--gold),var(--gold2))',WebkitBackgroundClip:'text',backgroundClip:'text' }}>In Dreaming</span>
          </h2>
          <button className="btn-primary" style={{ marginTop:16 }} onClick={()=>setModal(true)}>+ Pin Your Dream</button>
        </div>
        <div style={{ borderRadius:12,padding:'40px 32px',background:'rgba(8,11,22,.88)',border:'1px solid rgba(255,255,255,.04)' }}>
          <div style={{ height:1,background:'linear-gradient(90deg,transparent,rgba(255,179,71,.07),transparent)',marginBottom:32 }}/>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(190px,1fr))',gap:20 }}>
            {notes.map((n,i) => (
              <div key={n.id} className="sticky" style={{
                '--r':n.rotate, background:`linear-gradient(145deg,${n.color}12,${n.color}07)`,
                border:`1px solid ${n.color}2e`, borderRadius:4, padding:'20px 18px',
                position:'relative', transform:`rotate(${n.rotate})`,
                animation:`note-bob ${3.2+(i%4)*.7}s ease-in-out ${i*.18}s infinite`,
                boxShadow:`0 6px 26px rgba(0,0,0,.34),0 0 20px ${n.color}06`,
              }}>
                <div style={{ position:'absolute',top:-11,left:'50%',transform:'translateX(-50%)',width:13,height:13,borderRadius:'50%',background:`radial-gradient(circle at 33% 33%,${n.color},${n.color}7a)`,boxShadow:`0 0 10px ${n.color}` }}/>
                <div style={{ position:'absolute',top:-2,left:'28%',right:'28%',height:7,background:n.color+'11',borderRadius:2 }}/>
                <p style={{ color:'rgba(240,244,255,.82)',fontSize:13,lineHeight:1.65,marginBottom:11,marginTop:5 }}>{n.text}</p>
                <p style={{ color:n.color,fontSize:11,marginBottom:11 }}>— {n.name}</p>
                <button onClick={()=>fire(n.id)} style={{ background:'none',border:`1px solid ${n.color}28`,borderRadius:2,padding:'3px 10px',color:n.color,fontSize:11,cursor:'pointer',transition:'all .2s' }}>🔥 {n.fires}</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(false)}>
          <div className="glass" style={{ width:'min(500px,95vw)',padding:40,borderRadius:10,border:'1px solid rgba(0,255,178,.15)' }}>
            <div style={{ height:2,background:'linear-gradient(90deg,var(--teal),var(--violet),transparent)',marginBottom:26,borderRadius:1 }}/>
            <h3 className="cinzel" style={{ color:'var(--teal)',marginBottom:22,fontSize:21 }}>Pin Your Dream</h3>
            <textarea className="dream-ta" value={newD} onChange={e=>setNewD(e.target.value)} placeholder="My dream is to..." style={{ minHeight:100,marginBottom:14 }} rows={4}/>
            <input value={newN} onChange={e=>setNewN(e.target.value)} placeholder="Your first name (optional)"
              style={{ width:'100%',padding:'11px 16px',borderRadius:4,border:'1px solid rgba(255,255,255,.1)',background:'rgba(2,4,8,.82)',color:'var(--star)',fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',marginBottom:22 }}/>
            <div style={{ display:'flex',gap:12 }}>
              <button className="btn-primary" onClick={add}>Pin It 📌</button>
              <button className="btn-ghost"   onClick={()=>setModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* ── NEBULA CANVAS ─────────────────────────────────────────────── */
import { useEffect, useRef } from 'react'
export function NebulaCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current; if (!cv) return
    const ctx = cv.getContext('2d')
    const resize = () => { cv.width=cv.offsetWidth; cv.height=cv.offsetHeight }
    resize(); window.addEventListener('resize', resize)
    const orbs = [
      {x:.3,y:.4,r:300,col:'rgba(155,93,229,',sp:.0004,ph:0},
      {x:.7,y:.6,r:260,col:'rgba(0,255,178,', sp:.0006,ph:1.5},
      {x:.5,y:.5,r:200,col:'rgba(79,195,247,',sp:.0005,ph:3},
      {x:.2,y:.7,r:180,col:'rgba(255,107,157,',sp:.0007,ph:2},
    ]
    let t=0, raf
    const draw = () => {
      t++; ctx.clearRect(0,0,cv.width,cv.height)
      orbs.forEach(o => {
        const ox=o.x+Math.sin(t*o.sp+o.ph)*.04, oy=o.y+Math.cos(t*o.sp*1.3+o.ph)*.035
        const g=ctx.createRadialGradient(ox*cv.width,oy*cv.height,0,ox*cv.width,oy*cv.height,o.r)
        g.addColorStop(0,o.col+'0.07)'); g.addColorStop(.5,o.col+'0.04)'); g.addColorStop(1,o.col+'0)')
        ctx.fillStyle=g; ctx.fillRect(0,0,cv.width,cv.height)
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize',resize) }
  },[])
  return <canvas ref={ref} style={{ position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:1 }}/>
}

/* ── QUOTES ────────────────────────────────────────────────────── */
export function QuotesSection() {
  const [idx,  setIdx]  = useState(0)
  const [show, setShow] = useState(true)

  const go = useCallback(n => {
    setShow(false)
    setTimeout(() => { setIdx(n); setShow(true) }, 480)
  }, [])

  // Bug fix: use ref to avoid stale closure in interval
  const idxRef = useRef(idx)
  useEffect(() => { idxRef.current = idx }, [idx])

  useEffect(() => {
    const id = setInterval(() => go((idxRef.current + 1) % QUOTES.length), 5800)
    return () => clearInterval(id)
  }, [go])

  const q = QUOTES[idx]

  return (
    <section id="quotes" className="reveal" style={{ minHeight:'88vh',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',padding:'80px 5%',overflow:'hidden',background:'var(--void)' }}>
      <NebulaCanvas/>
      <div style={{ position:'absolute',inset:0,background:'rgba(2,4,8,.42)',zIndex:2,pointerEvents:'none' }}/>
      <Particles n={18}/>
      <div style={{ position:'relative',zIndex:3,maxWidth:880,textAlign:'center',width:'100%',
        opacity:show?1:0, transform:show?'translateY(0)':'translateY(18px)', transition:'opacity .45s,transform .45s' }}>
        <div style={{ fontSize:'clamp(70px,13vw,136px)',lineHeight:.82,fontFamily:'Georgia',color:'transparent',
          backgroundImage:`linear-gradient(180deg,${q.color}50,transparent)`,
          WebkitBackgroundClip:'text',backgroundClip:'text',userSelect:'none',marginBottom:0 }}>"</div>
        <p className="cinzel" style={{ fontSize:'clamp(17px,2.6vw,28px)',color:'rgba(240,244,255,.95)',lineHeight:1.78,
          marginBottom:30,fontWeight:400,marginTop:-14,textShadow:'0 2px 18px rgba(0,0,0,.6)' }}>{q.text}</p>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:14 }}>
          <div style={{ height:1,width:50,background:`linear-gradient(90deg,transparent,${q.color})`,transition:'background .5s' }}/>
          <p style={{ color:q.color,fontSize:12,letterSpacing:'3px',textTransform:'uppercase',fontWeight:500,transition:'color .5s' }}>— {q.author}</p>
          <div style={{ height:1,width:50,background:`linear-gradient(90deg,${q.color},transparent)`,transition:'background .5s' }}/>
        </div>
        <div style={{ display:'flex',gap:10,justifyContent:'center',marginTop:48 }}>
          {QUOTES.map((_,i) => (
            <button key={i} onClick={()=>go(i)} style={{ width:i===idx?24:7,height:7,borderRadius:4,background:i===idx?q.color:'rgba(240,244,255,.15)',border:'none',cursor:'pointer',transition:'all .4s cubic-bezier(.16,1,.3,1)' }}/>
          ))}
        </div>
        <div style={{ display:'flex',gap:14,justifyContent:'center',marginTop:14 }}>
          <button onClick={()=>go((idx-1+QUOTES.length)%QUOTES.length)} style={{ width:40,height:40,borderRadius:'50%',border:'1px solid rgba(255,255,255,.1)',background:'none',color:'rgba(240,244,255,.45)',fontSize:20,cursor:'pointer',transition:'all .3s' }}>‹</button>
          <button onClick={()=>go((idx+1)%QUOTES.length)}               style={{ width:40,height:40,borderRadius:'50%',border:'1px solid rgba(255,255,255,.1)',background:'none',color:'rgba(240,244,255,.45)',fontSize:20,cursor:'pointer',transition:'all .3s' }}>›</button>
        </div>
      </div>
    </section>
  )
}

/* ── INFO ───────────────────────────────────────────────────────── */
const INFO_DATA = [
  { icon:'🌌', title:'Our Mission',       color:'var(--teal)',   text:'BEYOND exists to remind every human being that their dreams are not too large — the world is simply not yet ready for them. We collect, celebrate, and amplify stories of people who dared to reach into what others called impossible.' },
  { icon:'🧠', title:'Why Dreams Matter', color:'var(--violet)', text:'Neuroscience confirms that visualizing your dream activates the same neural pathways as achieving it. Dreams are not escapism — they are the brain\'s blueprint for reality. Every invention, revolution, and masterpiece began exactly this way.' },
  { icon:'⚛️', title:'Science of Belief', color:'var(--gold)',   text:'The Pygmalion Effect proves that expectations shape outcomes. People who believe in their potential consistently outperform those with higher skill but lower self-belief. Belief is the most powerful performance modifier known to science.' },
]

export function InfoSection() {
  const [c1, r1] = useCounter(1000000000)
  const [c2, r2] = useCounter(8000000000)

  return (
    <section id="info" className="reveal" style={{ padding:'100px 5%',position:'relative',overflow:'hidden',background:'linear-gradient(180deg,var(--void),rgba(2,3,10,1))' }}>
      <Particles n={12}/>
      <div style={{ position:'relative',zIndex:2,maxWidth:1200,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:68 }}>
          <SecLabel color="var(--teal)">MORE INFORMATION</SecLabel>
          <h2 className="cinzel" style={{ fontSize:'clamp(24px,4vw,50px)',color:'var(--star)',lineHeight:1.15 }}>
            More Than<br/>
            <span style={{ color:'transparent',backgroundImage:'linear-gradient(90deg,var(--teal),var(--violet))',WebkitBackgroundClip:'text',backgroundClip:'text' }}>Inspiration</span>
          </h2>
        </div>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))',gap:22,marginBottom:76 }}>
          {INFO_DATA.map(c => (
            <TiltCard key={c.title} style={{ padding:'34px 30px',borderRadius:8,background:'rgba(4,6,16,.9)',border:'1px solid rgba(255,255,255,.05)',boxShadow:'0 4px 24px rgba(0,0,0,.4)',position:'relative',overflow:'hidden' }}>
              <div style={{ fontSize:32,marginBottom:14 }}>{c.icon}</div>
              <div style={{ height:1,background:`linear-gradient(90deg,${c.color}40,transparent)`,marginBottom:14 }}/>
              <h3 className="cinzel" style={{ color:c.color,fontSize:17,marginBottom:13 }}>{c.title}</h3>
              <p style={{ color:'rgba(240,244,255,.48)',fontSize:13.5,lineHeight:1.9 }}>{c.text}</p>
            </TiltCard>
          ))}
        </div>
        <div className="stats-grid" style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2,borderRadius:8,overflow:'hidden',border:'1px solid rgba(0,255,178,.07)' }}>
          {[
            { ref:r1, val:`${(c1/1e9).toFixed(1)}B+`, label:'Dreams Dreamed',    color:'var(--teal)'   },
            { ref:r2, val:`${(c2/1e9).toFixed(0)}B`,  label:'Dreamers on Earth', color:'var(--gold)'   },
            { ref:null,val:'∞',                        label:'Limits',            color:'var(--violet)' },
          ].map((s,i) => (
            <div key={i} ref={s.ref} style={{ padding:'52px 22px',textAlign:'center',background:'rgba(4,6,16,.9)',borderRight:i<2?'1px solid rgba(255,255,255,.04)':'none' }}>
              <div className="cinzel" style={{ fontSize:'clamp(30px,5vw,62px)',fontWeight:900,color:s.color,textShadow:`0 0 26px ${s.color}88`,lineHeight:1,marginBottom:12 }}>{s.val}</div>
              <p style={{ color:'rgba(240,244,255,.28)',fontSize:10,letterSpacing:'3px',textTransform:'uppercase' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── COMMUNITY ─────────────────────────────────────────────────── */
export function Community() {
  const [tab, setTab] = useState('roadmap')

  const tabStyle = (active) => ({
    padding:'11px 26px', border:'none', fontSize:11, letterSpacing:'1.5px',
    textTransform:'uppercase', fontWeight:600, cursor:'pointer',
    background: active ? 'rgba(79,195,247,.14)' : 'transparent',
    color:       active ? 'var(--blue)' : 'rgba(240,244,255,.4)',
    transition:'all .25s',
  })

  return (
    <section id="community" className="reveal" style={{ padding:'100px 5%',position:'relative',overflow:'hidden',background:'linear-gradient(180deg,rgba(2,3,10,1),var(--void))' }}>
      <Particles n={14}/>
      <div style={{ position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',fontSize:'clamp(80px,18vw,220px)',fontWeight:900,color:'transparent',fontFamily:"'Cinzel Decorative',serif",letterSpacing:16,WebkitTextStroke:'1px rgba(79,195,247,.03)',pointerEvents:'none',zIndex:0,whiteSpace:'nowrap',userSelect:'none' }}>GROW</div>
      <div style={{ position:'relative',zIndex:2,maxWidth:1200,margin:'0 auto' }}>
        <div style={{ textAlign:'center',marginBottom:60 }}>
          <SecLabel color="var(--blue)">GROWING TOGETHER</SecLabel>
          <h2 className="cinzel" style={{ fontSize:'clamp(24px,4vw,50px)',color:'var(--star)',marginBottom:14,lineHeight:1.15 }}>
            Where BEYOND<br/>
            <span style={{ color:'transparent',backgroundImage:'linear-gradient(90deg,var(--blue),var(--teal))',WebkitBackgroundClip:'text',backgroundClip:'text' }}>Goes Next</span>
          </h2>
          <div style={{ display:'inline-flex',borderRadius:4,border:'1px solid rgba(255,255,255,.08)',overflow:'hidden',marginTop:18 }}>
            <button style={{...tabStyle(tab==='roadmap'),borderRight:'1px solid rgba(255,255,255,.08)'}} onClick={()=>setTab('roadmap')}>🗺️ Roadmap</button>
            <button style={tabStyle(tab==='ideas')} onClick={()=>setTab('ideas')}>💡 Ideas</button>
          </div>
        </div>

        {tab === 'roadmap' && (
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(316px,1fr))',gap:22 }}>
            {ROADMAP.map(r => (
              <TiltCard key={r.phase} style={{ borderRadius:8,overflow:'hidden',background:'rgba(4,6,16,.9)',
                border:`1px solid ${r.status==='live'?'rgba(0,255,178,.2)':r.status==='building'?'rgba(79,195,247,.15)':'rgba(255,255,255,.05)'}` }}>
                <div style={{ height:2,background:r.status==='live'?'linear-gradient(90deg,var(--teal),var(--teal2))':r.status==='building'?'linear-gradient(90deg,var(--blue),var(--violet))':'linear-gradient(90deg,rgba(255,255,255,.12),transparent)' }}/>
                <div style={{ padding:'24px 26px' }}>
                  <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12 }}>
                    <span style={{ fontSize:24 }}>{r.icon}</span>
                    <span style={{ padding:'3px 10px',borderRadius:2,fontSize:9,letterSpacing:'2px',textTransform:'uppercase',fontWeight:700,
                      background:r.status==='live'?'rgba(0,255,178,.1)':r.status==='building'?'rgba(79,195,247,.09)':'rgba(255,255,255,.05)',
                      color:r.status==='live'?'var(--teal)':r.status==='building'?'var(--blue)':'rgba(240,244,255,.28)' }}>
                      {r.status==='live'?'● LIVE':r.status==='building'?'◐ BUILDING':'○ PLANNED'}
                    </span>
                  </div>
                  <p style={{ color:'rgba(240,244,255,.26)',fontSize:10,letterSpacing:'2px',marginBottom:5,textTransform:'uppercase' }}>{r.phase}</p>
                  <h3 className="cinzel" style={{ color:r.status==='live'?'var(--teal)':r.status==='building'?'var(--blue)':'rgba(240,244,255,.68)',fontSize:16,marginBottom:9 }}>{r.title}</h3>
                  <p style={{ color:'rgba(240,244,255,.45)',fontSize:13.5,lineHeight:1.75 }}>{r.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {tab === 'ideas' && (
          <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(275px,1fr))',gap:20 }}>
            {IDEAS.map(s => (
              <TiltCard key={s.title} style={{ borderRadius:8,padding:'24px',background:'rgba(4,6,16,.9)',border:'1px solid rgba(79,195,247,.1)',boxShadow:'0 4px 22px rgba(0,0,0,.4)',position:'relative',overflow:'hidden' }}>
                <div style={{ fontSize:25,marginBottom:11 }}>{s.emoji}</div>
                <div style={{ height:1,background:'linear-gradient(90deg,rgba(79,195,247,.18),transparent)',marginBottom:13 }}/>
                <h3 className="cinzel" style={{ fontSize:14,color:'var(--blue)',marginBottom:9 }}>{s.title}</h3>
                <p style={{ color:'rgba(240,244,255,.45)',fontSize:13,lineHeight:1.8 }}>{s.desc}</p>
                <div style={{ marginTop:16 }}><span style={{ padding:'3px 10px',borderRadius:2,border:'1px solid rgba(79,195,247,.18)',color:'rgba(79,195,247,.5)',fontSize:10,letterSpacing:'1.5px',textTransform:'uppercase' }}>Vote to build →</span></div>
              </TiltCard>
            ))}
          </div>
        )}

        <div style={{ textAlign:'center',marginTop:68,padding:'52px 36px',borderRadius:12,background:'rgba(79,195,247,.03)',border:'1px solid rgba(79,195,247,.09)',position:'relative',overflow:'hidden' }}>
          <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(79,195,247,.03),transparent 70%)',pointerEvents:'none' }}/>
          <div style={{ position:'relative',zIndex:1 }}>
            <p style={{ color:'var(--blue)',fontSize:10,letterSpacing:'5px',marginBottom:14 }}>JOIN THE MOVEMENT</p>
            <h3 className="cinzel" style={{ fontSize:'clamp(20px,3.2vw,36px)',color:'var(--star)',marginBottom:14,lineHeight:1.2 }}>Your Dream Deserves<br/>A Community Behind It</h3>
            <p style={{ color:'var(--dim)',fontSize:14,fontWeight:300,maxWidth:480,margin:'0 auto 32px' }}>10,000+ dreamers already here. The next chapter is being written now.</p>
            <div style={{ display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap' }}>
              <a href="#dreams"><button className="btn-primary">Share Your Dream</button></a>
              <a href="#wall"><button className="btn-ghost">See the Wall</button></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── FOOTER ────────────────────────────────────────────────────── */
const SOCIALS = [{ icon:'𝕏',label:'Twitter' },{ icon:'◉',label:'Instagram' },{ icon:'⌥',label:'GitHub' },{ icon:'in',label:'LinkedIn' }]

export function Footer() {
  return (
    <footer style={{ padding:'90px 5% 48px',position:'relative',overflow:'hidden',borderTop:'1px solid rgba(255,255,255,.04)',textAlign:'center',background:'linear-gradient(0deg,rgba(0,0,0,.5),transparent)' }}>
      <Particles n={14}/>
      <div style={{ position:'relative',zIndex:2 }}>
        <div className="cinzel-deco" style={{ fontSize:'clamp(42px,10vw,96px)',fontWeight:900,letterSpacing:12,color:'transparent',backgroundImage:'linear-gradient(172deg,#fff 0%,var(--blue) 55%,rgba(79,195,247,.28) 100%)',WebkitBackgroundClip:'text',backgroundClip:'text',lineHeight:1,marginBottom:14,animation:'float-up 7s ease-in-out infinite',filter:'drop-shadow(0 0 36px rgba(79,195,247,.22))' }}>BEYOND</div>
        <p style={{ color:'rgba(240,244,255,.24)',fontSize:14,fontStyle:'italic',fontWeight:300,marginBottom:44 }}>Built for every person who refused to stop dreaming.</p>
        <div style={{ height:1,background:'linear-gradient(90deg,transparent,rgba(79,195,247,.15),rgba(155,93,229,.15),transparent)',marginBottom:44 }}/>
        <div style={{ display:'flex',gap:14,justifyContent:'center',marginBottom:40 }}>
          {SOCIALS.map((s,i) => <a key={i} href="#" className="social-icon" aria-label={s.label}>{s.icon}</a>)}
        </div>
        <a href="mailto:hello@beyond.dreams" style={{ color:'rgba(79,195,247,.52)',fontSize:12,letterSpacing:'2px',textTransform:'uppercase',transition:'color .3s' }}
          onMouseEnter={e=>e.target.style.color='var(--blue)'} onMouseLeave={e=>e.target.style.color='rgba(79,195,247,.52)'}>
          hello@beyond.dreams
        </a>
        <p style={{ color:'rgba(240,244,255,.1)',fontSize:11,marginTop:34,letterSpacing:'1px' }}>© 2026 BEYOND · Infinite possibility · All dreams reserved</p>
      </div>
    </footer>
  )
}

/* ── DOT NAV + BACK TO TOP ─────────────────────────────────────── */
const SEC_IDS = ['hero','globe','stories','dreams','wall','quotes','info','community']

export function DotNav() {
  const [active, setActive] = useState('hero')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const els = SEC_IDS.map(id => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.4 }
    )
    els.forEach(el => obs.observe(el))
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <nav className="dot-nav">
        {SEC_IDS.map(id => <a key={id} href={`#${id}`} className={active===id?'active':''} />)}
      </nav>
      {showTop && <button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button>}
    </>
  )
}
