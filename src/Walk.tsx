import { useEffect, useRef, type ReactNode } from 'react'

/** Scroll progress at which hero card i lands; the cards' CSS reads the same number as --a. */
export const at = (i: number) => 0.1 + i * 0.095

/** The finished room, pinned while the page scrolls. --p (0 to 1) drives everything laid over it. */
export default function Walk({ children }: { children: ReactNode }) {
  const sec = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sec.current
    if (!el) return
    const cards = [...el.querySelectorAll('.hc')]
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const run = r.height - window.innerHeight
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0
      el.style.setProperty('--p', p.toFixed(4))
      el.dataset.beat = p < 0.1 ? '1' : p > 0.82 ? '3' : '2'
      // a card that has not landed is invisible, so keep it out of the tab order too
      cards.forEach((c, i) => c.classList.toggle('on', p > at(i)))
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
          {/* A public-domain (CC0) photo by Breather, not our own project: swap public/build/hero-*.jpg for a real render.
              Source: https://commons.wikimedia.org/wiki/File:21_Poland_St,_London,_United_Kingdom_(Unsplash).jpg */}
          <img
            className="walk-frame"
            src="./build/hero-1920.jpg"
            srcSet="./build/hero-960.jpg 960w, ./build/hero-1920.jpg 1920w"
            sizes="(orientation: portrait) 180vh, 100vw"
            alt="A bright, finished interior: a sofa, a long table and tall windows under exposed ducts."
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="walk-shade" aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
