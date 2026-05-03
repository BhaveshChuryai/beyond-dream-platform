import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Particles from './Particles'
import { DREAMERS } from '../data'

const EarthCanvas = dynamic(() => Promise.resolve(EarthCanvasInner), { ssr: false })

const WORDS = ['Dream','Believe','Ignite','Rise','Beyond','Create','Transcend','Dare','Achieve','Persist','Evolve','Ascend']

export default function GlobeSection() {
  const [activeId, setActiveId] = useState(null)
  const active = DREAMERS.find(d => d.id === activeId)

  return (
    <section id="globe" style={{minHeight:'100vh',position:'relative',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'90px 5% 80px',overflow:'hidden',background:'var(--void)'}}>
      <Particles n={16}/>
      <div className="ticker-wrap" style={{position:'relative',zIndex:2,width:'100%'}}>
        <div className="ticker-inner">
          {[...WORDS,...WORDS].map((w,i)=><span key={i} className="ticker-item">{w}<span style={{color:'var(--blue)',margin:'0 10px'}}>✦</span></span>)}
        </div>
      </div>
      <div style={{position:'relative',zIndex:2,textAlign:'center',width:'100%',maxWidth:1100,marginTop:44}}>
        <div className="sec-label">
          <div className="line" style={{background:'linear-gradient(90deg,transparent,var(--gold))'}}/>
          <span className="text" style={{color:'var(--gold)'}}>THE LIVING GLOBE</span>
          <div className="line" style={{background:'linear-gradient(90deg,var(--gold),transparent)'}}/>
        </div>
        <h2 className="cinzel" style={{fontSize:'clamp(22px,4vw,48px)',marginBottom:12,color:'var(--star)',lineHeight:1.15}}>
          Every Dream Started<br/>
          <span style={{color:'transparent',backgroundImage:'linear-gradient(90deg,var(--gold),var(--gold2),var(--teal))',WebkitBackgroundClip:'text',backgroundClip:'text'}}>Somewhere On This Planet</span>
        </h2>
        <p style={{color:'var(--dim)',marginBottom:44,fontSize:14,fontWeight:300}}>
          <span style={{color:'rgba(0,255,178,.6)'}}>Drag to rotate</span> · Click a chip to learn their story
        </p>

        {/* Globe wrapper — EarthCanvas observes this div for size */}
        <div style={{position:'relative',width:'min(480px,88vw)',height:'min(480px,88vw)',margin:'0 auto'}}>
          <div style={{position:'absolute',inset:'-16px',borderRadius:'50%',background:'radial-gradient(circle,transparent 47%,rgba(30,120,255,.09) 58%,rgba(20,80,200,.06) 70%,transparent 82%)',boxShadow:'0 0 80px rgba(30,80,255,.09)',pointerEvents:'none',zIndex:0}}/>
          <div style={{position:'absolute',inset:0,borderRadius:'50%',overflow:'hidden',zIndex:2,boxShadow:'inset -42px -26px 75px rgba(0,0,0,.68),0 0 70px rgba(0,40,160,.1)'}}>
            <EarthCanvas/>
          </div>
          <div style={{position:'absolute',inset:'-3px',borderRadius:'50%',background:'radial-gradient(circle,transparent 51%,rgba(120,190,255,.06) 57%,transparent 65%)',pointerEvents:'none',zIndex:6}}/>
        </div>

        {active && (
          <div className="glass" style={{maxWidth:420,width:'100%',margin:'20px auto 0',padding:'18px 22px',borderRadius:8,textAlign:'left',border:`1px solid ${active.color}44`,boxShadow:`0 12px 40px rgba(0,0,0,.7),0 0 22px ${active.color}15`}}>
            <div style={{height:2,background:`linear-gradient(90deg,${active.color},transparent)`,marginBottom:12,borderRadius:1}}/>
            <p style={{color:active.color,fontWeight:600,fontSize:14,marginBottom:3}}>{active.name}</p>
            <p style={{color:'rgba(240,244,255,.38)',fontSize:11,marginBottom:8}}>{active.loc}</p>
            <p style={{color:'rgba(240,244,255,.82)',fontSize:13,lineHeight:1.65}}>{active.story}</p>
          </div>
        )}

        <div style={{display:'flex',flexWrap:'wrap',gap:10,justifyContent:'center',marginTop:34}}>
          {DREAMERS.map(d=>(
            <button key={d.id} className={`btn-tag${activeId===d.id?' active':''}`}
              onClick={()=>setActiveId(activeId===d.id?null:d.id)}
              style={activeId===d.id?{borderColor:d.color,color:d.color}:{}}>
              <span style={{color:d.color,marginRight:5}}>✦</span>{d.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function EarthCanvasInner() {
  const wrapRef = useRef(null)   // observe wrapper div for real pixel size
  const canvasRef = useRef(null)
  const glRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapRef.current
    const cv = canvasRef.current
    if (!wrapper || !cv) return

    let initiated = false

    function startWebGL(W, H) {
      if (initiated) return
      if (W < 10 || H < 10) return
      initiated = true

      const dpr = window.devicePixelRatio || 1
      cv.width  = Math.floor(W * dpr)
      cv.height = Math.floor(H * dpr)

      const gl = cv.getContext('webgl', { antialias: true, alpha: true })
      if (!gl) { console.error('WebGL not supported'); return }
      glRef.current = gl

      gl.enable(gl.DEPTH_TEST)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
      gl.viewport(0, 0, cv.width, cv.height)
      gl.clearColor(0, 0, 0, 0)

      // ── Sphere ────────────────────────────────────────────────
      const SEG = 64
      const pos=[], nrm=[], uvs=[], idx=[]
      for (let la=0; la<=SEG; la++) {
        const th=la*Math.PI/SEG, st=Math.sin(th), ct=Math.cos(th)
        for (let lo=0; lo<=SEG; lo++) {
          const ph=lo*2*Math.PI/SEG
          const x=Math.cos(ph)*st, y=ct, z=Math.sin(ph)*st
          pos.push(x,y,z); nrm.push(x,y,z); uvs.push(lo/SEG, la/SEG)
        }
      }
      for (let la=0; la<SEG; la++) for (let lo=0; lo<SEG; lo++) {
        const a=la*(SEG+1)+lo, b=a+SEG+1
        idx.push(a,b,a+1, b,b+1,a+1)
      }
      const idxLen = idx.length

      const buf=(t,d,T)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,new T(d),gl.STATIC_DRAW);return b}
      const vB=buf(gl.ARRAY_BUFFER,pos,Float32Array)
      const nB=buf(gl.ARRAY_BUFFER,nrm,Float32Array)
      const uB=buf(gl.ARRAY_BUFFER,uvs,Float32Array)
      const iB=buf(gl.ELEMENT_ARRAY_BUFFER,idx,Uint16Array)

      // ── Shaders ───────────────────────────────────────────────
      const VS=`attribute vec3 aPos,aNorm;attribute vec2 aUV;uniform mat4 uMVP,uNM;varying vec3 vN,vP;varying vec2 vU;void main(){vN=normalize((uNM*vec4(aNorm,0.)).xyz);vP=(uNM*vec4(aPos,1.)).xyz;vU=aUV;gl_Position=uMVP*vec4(aPos,1.);}`
      const FS=`precision highp float;uniform sampler2D uDay,uNight,uCloud;uniform vec3 uL;varying vec3 vN,vP;varying vec2 vU;void main(){vec3 N=normalize(vN);vec3 c=texture2D(uNight,vU).rgb*1.6;float atm=pow(1.-abs(dot(N,normalize(vP))),3.)*1.2;c+=vec3(.05,.15,.5)*atm;gl_FragColor=vec4(c,1.);}`

      const mkSh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s}
      const prog=gl.createProgram()
      gl.attachShader(prog,mkSh(gl.VERTEX_SHADER,VS))
      gl.attachShader(prog,mkSh(gl.FRAGMENT_SHADER,FS))
      gl.linkProgram(prog)
      if(!gl.getProgramParameter(prog,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(prog))
      gl.useProgram(prog)

      const attr=(name,b,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);const l=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,0,0)}
      attr('aPos',vB,3); attr('aNorm',nB,3); attr('aUV',uB,2)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,iB)

      const uMVP=gl.getUniformLocation(prog,'uMVP')
      const uNM =gl.getUniformLocation(prog,'uNM')
      const uL  =gl.getUniformLocation(prog,'uL')
      const uDay=gl.getUniformLocation(prog,'uDay')
      const uNig=gl.getUniformLocation(prog,'uNight')
      const uCld=gl.getUniformLocation(prog,'uCloud')

      // ── Textures ──────────────────────────────────────────────
      const mkProc=(w,h,night)=>{
        const d=new Uint8Array(w*h*3)
        for(let i=0;i<w*h;i++){
          const u=(i%w)/w,v=Math.floor(i/w)/h
          const land=Math.sin(u*Math.PI*6+1)*Math.sin(v*Math.PI*4+.5)>.1
          if(night){d[i*3]=land?25:2;d[i*3+1]=land?35:3;d[i*3+2]=land?70:8}
          else{d[i*3]=land?34:15;d[i*3+1]=land?80:80;d[i*3+2]=land?34:160}
        }
        const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,d)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
        return t
      }

      // Start with procedural textures so globe shows IMMEDIATELY
      const textures = [
        mkProc(512,256,false),
        mkProc(512,256,true),
        (() => {
          const d=new Uint8Array(256*128*3).fill(8)
          const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,256,128,0,gl.RGB,gl.UNSIGNED_BYTE,d)
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
          return t
        })()
      ]

      // Try to load real textures — upgrade when ready
      const loadImg=(slot,url)=>{
        const img=new Image()
        img.onload=()=>{
          const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
          textures[slot]=t
        }
        img.onerror=()=>console.warn('Texture not found:',url,'(using fallback)')
        img.src=url
      }
      loadImg(0,'/textures/earth_day.jpg')
      loadImg(1,'/textures/earth_night.jpg')
      loadImg(2,'/textures/earth_clouds.png')

      // ── Interaction ───────────────────────────────────────────
      let rotY=0.4,rotX=0.15,drag=false,lx=0,ly=0,vx=0,vy=0
      const xy=e=>e.touches?[e.touches[0].clientX,e.touches[0].clientY]:[e.clientX,e.clientY]
      const dn=e=>{drag=true;[lx,ly]=xy(e);vx=vy=0}
      const mv=e=>{if(!drag)return;const[cx,cy]=xy(e);vx=(cx-lx)*.005;vy=(cy-ly)*.005;rotY+=vx;rotX+=vy;rotX=Math.max(-1.2,Math.min(1.2,rotX));lx=cx;ly=cy}
      const up=()=>{drag=false}
      cv.addEventListener('mousedown',dn); cv.addEventListener('mousemove',mv); cv.addEventListener('mouseup',up)
      cv.addEventListener('touchstart',dn,{passive:true}); cv.addEventListener('touchmove',mv,{passive:true}); cv.addEventListener('touchend',up)

      // ── Matrix helpers ────────────────────────────────────────
      const m4=()=>new Float32Array(16)
      const eye=m=>{m.fill(0);m[0]=m[5]=m[10]=m[15]=1;return m}
      // COLUMN-MAJOR multiply (required for WebGL uniformMatrix4fv)
      const mul=(a,b)=>{const r=m4();for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];r[i*4+j]=s}return r}
      const RX=a=>{const m=eye(m4()),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=-s;m[9]=s;m[10]=c;return m}
      const RY=a=>{const m=eye(m4()),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=s;m[8]=-s;m[10]=c;return m}
      const TR=(x,y,z)=>{const m=eye(m4());m[12]=x;m[13]=y;m[14]=z;return m}
      const PR=(fov,asp,n,f)=>{const m=m4(),t=Math.tan(fov/2);m[0]=1/(t*asp);m[5]=1/t;m[10]=-(f+n)/(f-n);m[11]=-1;m[14]=-2*f*n/(f-n);return m}

      // ── Render loop ───────────────────────────────────────────
      const t0=Date.now()
      const draw=()=>{
        gl.viewport(0,0,cv.width,cv.height)
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
        if(!drag){vx*=.95;vy*=.95;rotY+=vx;rotX+=vy}
        const t=(Date.now()-t0)/1000
        const ay=drag?rotY:rotY+t*0.08
        const mR=mul(RX(rotX),RY(ay))
        const mv2=mul(TR(0,0,-2.6),mR)
        const mvp=mul(PR(0.9,cv.width/cv.height,0.1,100),mv2)
        gl.uniformMatrix4fv(uMVP,false,mvp)
        gl.uniformMatrix4fv(uNM,false,mR)
        gl.uniform3f(uL,1.4,.5,1.2)
        gl.uniform1i(uDay,0); gl.uniform1i(uNig,1); gl.uniform1i(uCld,2)
        for(let s=0;s<3;s++){gl.activeTexture(gl.TEXTURE0+s);gl.bindTexture(gl.TEXTURE_2D,textures[s])}
        gl.drawElements(gl.TRIANGLES,idxLen,gl.UNSIGNED_SHORT,0)
        rafRef.current=requestAnimationFrame(draw)
      }
      draw()
    }

    // ── Observe WRAPPER div (not canvas) for reliable size ────
    const ro = new ResizeObserver(entries => {
      const {width, height} = entries[0].contentRect
      if (!initiated && width > 10 && height > 10) {
        startWebGL(width, height)
      } else if (initiated && glRef.current) {
        const dpr = window.devicePixelRatio || 1
        cv.width  = Math.floor(width  * dpr)
        cv.height = Math.floor(height * dpr)
      }
    })
    ro.observe(wrapper)

    // Fallback: also try after a small delay in case ResizeObserver fires too late
    const timer = setTimeout(() => {
      if (!initiated) {
        const rect = wrapper.getBoundingClientRect()
        startWebGL(rect.width || wrapper.offsetWidth, rect.height || wrapper.offsetHeight)
      }
    }, 200)

    return () => {
      ro.disconnect()
      clearTimeout(timer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    // wrapper div — ResizeObserver watches this
    <div ref={wrapRef} style={{width:'100%',height:'100%'}}>
      <canvas ref={canvasRef} style={{width:'100%',height:'100%',display:'block',cursor:'grab'}}/>
    </div>
  )
}
