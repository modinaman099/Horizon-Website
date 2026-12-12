/**
 * The paperwork a firm juggles, roaming in CSS 3D. Sheets drift on their own;
 * a pointer (or a finger) pushes them away and tilts them, and they spring back.
 */
import { useEffect, useRef, type CSSProperties } from 'react'
import Glyph, { type Kind } from './Glyph'

// [label, who usually does it, glyph, x%, y%, depth px, rotation deg]
const SHEETS: [string, string, Kind, number, number, number, number][] = [
  ['Interior drawings', 'Designer', 'plan', 4, 2, 60, -8],
  ['Tender search', 'Someone, when free', 'find', 46, 0, -40, 6],
  ['Quantities', 'Bid estimator', 'qty', 92, 8, 120, 3],
  ['Vendor prices', 'Phone calls', 'buy', 24, 40, 20, -5],
  ['BOQ', 'Bid estimator', 'boq', 70, 36, -20, 7],
  ['Phase plan', 'Site lead', 'phase', 100, 58, 80, -4],
  ['Eligibility check', 'Bid filler', 'check', 8, 86, -60, 9],
  ['Tender forms', 'Bid filler', 'file', 56, 88, 40, -6],
]

export default function Papers() {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = stage.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const faces = [...el.querySelectorAll<HTMLElement>('.pp-face')]
    const st = faces.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, cx: 0, cy: 0 }))
    let px = -1e4, py = -1e4, mx = 0, my = 0, raf = 0, on = false, idle = 0

    const measure = () => {
      const b = el.getBoundingClientRect()
      faces.forEach((f, i) => {
        const r = (f.parentElement as HTMLElement).getBoundingClientRect()
        st[i].cx = r.left - b.left + r.width / 2
        st[i].cy = r.top - b.top + r.height / 2
      })
    }

    const tick = () => {
      raf = 0
      const R = Math.max(150, el.clientWidth * 0.22)
      let moving = false
      faces.forEach((f, i) => {
        const s = st[i]
        const dx = s.cx + s.x - px, dy = s.cy + s.y - py
        const d = Math.hypot(dx, dy) || 1
        const push = d < R ? (1 - d / R) ** 2 * 110 : 0
        // spring toward the pushed-away target
        s.vx = (s.vx + ((dx / d) * push - s.x) * 0.08) * 0.82
        s.vy = (s.vy + ((dy / d) * push - s.y) * 0.08) * 0.82
        s.x += s.vx; s.y += s.vy
        if (Math.abs(s.vx) + Math.abs(s.vy) > 0.05 || push) moving = true
        f.style.transform =
          `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,${(push * 0.9).toFixed(1)}px)` +
          ` rotateX(${(-s.y * 0.32).toFixed(1)}deg) rotateY(${(s.x * 0.32).toFixed(1)}deg)`
      })
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
      if (on && (moving || idle-- > 0)) raf = requestAnimationFrame(tick)
    }
    const kick = () => { idle = 30; if (!raf && on) raf = requestAnimationFrame(tick) }

    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      px = e.clientX - b.left; py = e.clientY - b.top
      mx = (px / b.width - 0.5) * 2; my = (py / b.height - 0.5) * 2
      kick()
    }
    const leave = () => { px = py = -1e4; mx = my = 0; kick() }

    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { measure(); kick() } })
    io.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointercancel', leave)
    window.addEventListener('resize', measure)
    return () => {
      io.disconnect(); cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', move)
      el.removeEventListener('pointerleave', leave); el.removeEventListener('pointercancel', leave)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div className="pp-stage" ref={stage}>
      <ul className="pp-world">
        {SHEETS.map(([label, who, kind, x, y, z, r], i) => (
          <li
            key={label}
            className="pp"
            style={{ left: `${x}%`, top: `${y}%`, '--z': `${z}px`, '--r': `${r}deg`, '--d': `${-i * 1.7}s` } as CSSProperties}
          >
            <div className="pp-float">
              <div className="pp-face">
                <Glyph kind={kind} className="pp-glyph" />
                <span className="pp-label">{label}</span>
                <span className="pp-who">{who}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
