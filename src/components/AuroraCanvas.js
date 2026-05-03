import { useEffect, useRef } from 'react'

export default function AuroraCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const gl = cv.getContext('webgl')
    if (!gl) return
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; gl.viewport(0,0,cv.width,cv.height) }
    resize(); window.addEventListener('resize', resize)
    const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`
    const FS = `precision highp float;
uniform vec2 R;uniform float T;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*n(p);p=p*2.+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/R,q=uv-.5;q.x*=R.x/R.y;
  float t=T*.028;
  float n1=fbm(q*1.5+vec2(t*.7,t*.25));
  float n2=fbm(q*2.1-vec2(t*.45,t*.65)+vec2(n1*.65,0.));
  float n3=fbm(q*1.0+vec2(n2*.85,n1*.45)+t*.1);
  float n4=fbm(q*2.8+vec2(t*.35,-t*.55)+vec2(n3*.35,0.));
  vec3 col=vec3(.007,.012,.032);
  float band=pow(max(0.,1.-abs(uv.y-.54)*2.6),2.4)*n3*1.2;
  col+=vec3(0.,1.,.68)*band*n2*1.4;
  col+=vec3(.5,.16,.85)*band*n1*.8;
  col+=vec3(.9,.6,.18)*band*(1.-n2)*.35;
  col+=vec3(0.,.5,.9)*band*n4*.35;
  float mw=fbm(vec2(uv.x*3.,uv.y*1.4+.3)+t*.04);
  col+=vec3(.12,.08,.25)*mw*mw*.15*pow(max(0.,1.-abs(uv.y-.44)*4.),1.4);
  float st=pow(h(floor(uv*950.+T*.007)),24.)*.85;
  col+=st*vec3(1.,.94,.88);
  col*=clamp(1.-length(q)*1.05,0.,1.);
  col=pow(max(col,vec3(0.)),vec3(.8));
  gl_FragColor=vec4(col,1.);}`
    const mkS=(t,s)=>{const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh}
    const pr=gl.createProgram()
    gl.attachShader(pr,mkS(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mkS(gl.FRAGMENT_SHADER,FS))
    gl.linkProgram(pr);gl.useProgram(pr)
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
    const pa=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pa);gl.vertexAttribPointer(pa,2,gl.FLOAT,false,0,0)
    const uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T')
    let raf, t0=performance.now()
    const draw=()=>{gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,(performance.now()-t0)/1000);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(draw)}
    draw()
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}
  },[])
  return <canvas ref={ref} style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0,pointerEvents:'none'}}/>
}
