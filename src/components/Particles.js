import { useState, useEffect } from 'react'

const COLS = ['rgba(0,255,178,.38)','rgba(155,93,229,.32)','rgba(255,179,71,.26)','rgba(79,195,247,.32)']

// Bug fix: Math.random() during SSR caused server/client mismatch (hydration error)
// Fix: generate particles only on the client after mount
export default function Particles({ n = 14 }) {
  const [pts, setPts] = useState([])

  useEffect(() => {
    setPts(Array.from({ length: n }, (_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      sz: Math.random() * 2 + .6,
      dur: 14 + Math.random() * 20,
      delay: -Math.random() * 20,
      dx: (Math.random() - .5) * 150 + 'px',
      col: COLS[i % COLS.length],
      op: (.15 + Math.random() * .4).toFixed(2),
    })))
  }, [n])

  return (
    <div className="particles">
      {pts.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left, bottom: '-8px',
          width: p.sz, height: p.sz,
          background: p.col,
          boxShadow: `0 0 ${p.sz * 3}px ${p.col}`,
          '--dx': p.dx, '--op': p.op,
          animationDuration: p.dur + 's',
          animationDelay: p.delay + 's',
        }} />
      ))}
    </div>
  )
}
