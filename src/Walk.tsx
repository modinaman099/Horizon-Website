import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// one office floor, built in the order a real fit-out happens; each frame fades in over the one before
export const FRAMES = ['Site', 'Marking', 'Framing', 'Electrical', 'HVAC', 'Civil', 'Paint', 'Glass', 'Lighting', 'Furnished']
// scroll progress where each frame starts fading in (frame 1 is the base)
const AT = FRAMES.map((_, i) => (i === 0 ? 0 : 0.08 + (i - 1) * 0.078))

export default function Walk({ children }: { children: ReactNode }) {
  const sec = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sec.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const run = r.height - window.innerHeight
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0
      el.style.setProperty('--p', p.toFixed(4))
      el.dataset.beat = p < 0.1 ? '1' : p > 0.82 ? '3' : '2'
      document.documentElement.classList.toggle('on-paper', r.bottom < 70)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  return (
    <section ref={sec} className="walk" id="top">
      <div className="walk-stage">
        <div className="walk-cam">
          {FRAMES.map((f, i) => (
            <img
              key={f}
              className="walk-frame"
              style={{ '--a': AT[i] } as CSSProperties}
              src={`./build/s${i + 1}-1600.jpg`}
              srcSet={`./build/s${i + 1}-960.jpg 960w, ./build/s${i + 1}-1600.jpg 1536w`}
              sizes="(orientation: portrait) 180vh, 100vw"
              alt={i === 0 ? 'An empty concrete office floor, before the fit-out starts.' : ''}
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding="async"
            />
          ))}
        </div>
        <div className="walk-shade" aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
