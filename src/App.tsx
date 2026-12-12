import { useEffect, useRef } from 'react'
import Glyph, { type Kind } from './Glyph'
import LoopDiagram from './LoopDiagram'
import Walk from './Walk'
import Papers from './Papers'

/** The Fast Sun. Themed with currentColor, so a parent's colour sets it. */
function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 215 92" fill="none" aria-hidden="true">
      <mask id="fs-cut" maskUnits="userSpaceOnUse" x="30" y="0" width="185" height="92">
        <path d="M50 88a80 80 0 0 1 160 0Z" fill="#fff" />
        <rect x="62" y="25" width="45" height="13" fill="#000" />
        <rect x="30" y="50" width="92" height="13" fill="#000" />
        <rect x="38" y="74" width="96" height="13" fill="#000" />
      </mask>
      <path d="M50 88a80 80 0 0 1 160 0Z" fill="currentColor" mask="url(#fs-cut)" />
      <g fill="currentColor" opacity="0.5">
        <rect y="25" width="34" height="13" rx="6.5" />
        <rect y="50" width="34" height="13" rx="6.5" />
        <rect y="74" width="34" height="13" rx="6.5" />
      </g>
    </svg>
  )
}

// [service, what it means for the firm, what lands in their inbox, glyph]
const SERVICES: [string, string, string[], Kind][] = [
  ['Tender discovery', 'Answer a few questions about the work you take on. We scout the internet and send back the tenders that fit.', ['Matched tender list', 'Scope summary', 'Deadlines', 'Eligibility snapshot'], 'find'],
  ['Tender analysis', 'No more reading a 250-page tender. We structure it, summarise it and flag the risky terms, so you know exactly what you are bidding on.', ['Structured summary', 'Scope breakdown', 'Risky terms flagged', 'Go / no-go view'], 'check'],
  ['Floor plans and interior design', 'Detailed floor plan drawings, with interior design options to choose from.', ['Floor plans', 'Layouts, elevations, sections', 'Detail drawings', 'Design options'], 'plan'],
  ['MEP BIM models', 'Plumbing, fire, HVAC and electrical routed around the structure and coordinated in 3D, so problems show up on screen, not on site.', ['MEP BIM models', 'Coordination models', '3D views'], 'mep'],
  ['Walkable 3D models', 'Photo-realistic 3D models your client can walk through before anything is built.', ['Photo-realistic views', 'Walkthrough model'], 'walk'],
  ['Material estimate', 'From the drawings and measurements, the material the job will need, so you have a rough idea early.', ['Take-offs from drawings', 'Quantity sheets', 'Specification list'], 'qty'],
  ['Procurement assistance', 'Need something you have never bought before, like a cricket pitch? Or no time to call around? We find the vendors and compare them.', ['Vendor list with prices', 'Comparison with GST and delivery', 'Delivery timelines'], 'buy'],
  ['Complete BOQ', 'A full BOQ your team can bid with: a cost breakdown, with the best vendors and prices for most items.', ['Item-wise priced BOQ', 'Rate analysis', 'Best vendor per item', 'Abstract of cost'], 'boq'],
  ['Tender filing', 'We read the invitation document and build the whole tender file. Send your documents and it comes back ready to sign and upload. If not, we mark where each one goes.', ['Filled forms', 'Compiled annexures', 'Document checklist', 'Submission-ready pack'], 'file'],
  ['Phase-wise execution plan', 'The work split into phases, from site work to when each order goes out, so material arrives on time. Built around your manpower on site.', ['Phase plan', 'Completion dates', 'Order dates', 'Procurement calendar'], 'phase'],
]

const CHAIN: [string, Kind][] = [
  ['Drawings', 'plan'],
  ['Material estimate', 'qty'],
  ['Procurement', 'buy'],
  ['BOQ', 'boq'],
  ['Tender file', 'file'],
]

const LOOP = ['You tell us what you need', 'Our system drafts it', 'A professional audits and signs it', 'You get finished work']

const OPTIONS: [string, string, boolean][] = [
  ['Hire someone experienced', 'High salary, paid whether you have projects or not. Hard to earn it back.', false],
  ['Train a newcomer', 'Months of training. Slow, makes mistakes, and can leave any day.', false],
  ['Freelancers and people you know', 'Available when they are available. Nobody checks the work.', false],
  ['Horizon', 'A per-project rate. Every deliverable checked and signed by a professional. Nobody to hire, train or lose.', true],
]

function Head({ label }: { label: string }) {
  return (
    <p className="head" data-reveal>
      {label}
    </p>
  )
}

export default function App() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )
    root.current?.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    // the plan clips itself to "draw", which hides it from the observer — so watch its section
    root.current?.querySelectorAll('[data-draw]').forEach((el) => el.parentElement && io.observe(el.parentElement))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={root}>
      <header className="nav">
        <a className="nav-brand" href="#top">
          <Mark className="nav-mark" />
          <span>Horizon</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#desk">What we take off your desk</a>
          <a href="#loop">How it works</a>
          <a href="#cost">Why it costs less</a>
          <a href="#make">What we do</a>
        </nav>
        <a className="nav-cta" href="./contact.html">
          Let&rsquo;s talk
        </a>
      </header>

      {/* 1 ------------------------------------------------- the walk-in */}
      <Walk>
        <div className="beat beat-1">
          <div className="wrap">
            <p className="ai-badge">
              <span className="ai-dot" aria-hidden="true" />
              AI-native services company
            </p>
            <h1 className="wordmark">Horizon</h1>
            <p className="beat-lead">
              We do the backend work for interior design-and-build firms: tenders, drawings, BOQs,
              procurement and filing. Finished, checked, delivered.
            </p>
            <span className="scroll-hint" aria-hidden="true">
              Scroll to build
            </span>
          </div>
        </div>

        {/* the line lands once the room is finished */}
        <div className="beat beat-3">
          <div className="wrap">
            <h2 className="end-line">
              You win the bid.
              <span>We do the backend work.</span>
            </h2>
          </div>
        </div>
      </Walk>

      {/* 2 ------------------------------------------------------ the desk */}
      <section className="sec desk" id="desk">
        <div className="wrap desk-grid">
          <div>
            <Head label="What we take off your desk" />
            <h2 data-reveal>Every project means running a team.</h2>
            <p className="lead" data-reveal>
              Interior designers, architects, mechanical, electrical and plumbing engineers, CAD/3D artists,
              quantity surveyors, project managers, site supervisors, subcontractors and finance staff.
            </p>
            <p className="lead" data-reveal>
              Plus hours on the phone finding a better price. Most firms hold it together with freelancers,
              someone they know, or one person they spent months training, who can leave any day.
            </p>
            <p className="desk-out" data-reveal>
              Or you just send it to us.
            </p>
            <p className="desk-after" data-reveal>
              That&rsquo;s all you do. We send back finished, checked work, without you hiring, training or
              managing anyone.
            </p>
          </div>
          <div className="desk-fig" data-reveal>
            <Papers />
            <p className="desk-hint" aria-hidden="true">Move through the papers</p>
          </div>
        </div>
      </section>

      {/* 4 ----------------------------------------------------------- loop */}
      <section className="sec" id="loop">
        <div className="wrap">
          <Head label="How it works" />
          <h2 className="measure" data-reveal>
            Made by our system. Audited by a professional.
          </h2>
          <div className="loop-wrap">
            <div>
              <ol className="loop">
                {LOOP.map((l, i) => (
                  <li key={l} data-reveal style={{ transitionDelay: `${i * 70}ms`, animationDelay: `${i * 2.25}s` }}>
                    <span className="loop-no">{i + 1}</span>
                    <span className="loop-name">{l}</span>
                  </li>
                ))}
              </ol>
              <p className="loop-back" data-reveal>
                <span aria-hidden="true">&#8630;</span> Every check is documented, so the next job is better.
              </p>
            </div>
            <div className="loop-fig" data-reveal>
              <LoopDiagram className="loop-svg" />
              <Mark className="loop-mark" />
            </div>
          </div>
        </div>
      </section>

      {/* 5 ----------------------------------------------------------- cost */}
      <section className="sec" id="cost">
        <div className="wrap">
          <Head label="Why it costs less" />
          <h2 className="measure" data-reveal>
            Less per project than the person you would hire.
          </h2>
          <ul className="cost">
            {OPTIONS.map(([t, d, us], i) => (
              <li key={t} className={us ? 'cost-us' : undefined} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                {us && <Mark className="cost-mark" />}
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 --------------------------------------------------- what we make */}
      <section className="sheet" id="make">
        <div className="wrap">
          <Head label="What we do" />
          <div className="sheet-top">
            <h2 data-reveal>Tender to handover. Ten services, one team.</h2>
            <p className="sheet-span" data-reveal>
              <span>Tender</span>
              <span className="span-rule" aria-hidden="true" />
              <span>Handover</span>
            </p>
          </div>

          <ol className="sched">
            {SERVICES.map(([name, desc, items, kind], i) => (
              <li key={name} data-reveal style={{ transitionDelay: `${Math.min(i, 5) * 50}ms` }}>
                <div className="s-id">
                  <span className="s-no">{String(i + 1).padStart(2, '0')}</span>
                  <Glyph kind={kind} className="s-glyph" />
                </div>
                <div>
                  <h3 className="s-name">{name}</h3>
                  <p className="s-desc">{desc}</p>
                </div>
                <ul className="s-items">
                  {items.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7 ---------------------------------------------------------- chain */}
      <section className="sec" id="chain">
        <div className="wrap">
          <Head label="The chain" />
          <h2 className="measure" data-reveal>
            Every step feeds the next. One team handles the whole chain.
          </h2>
          <div className="chain" data-reveal>
            <span className="chain-track" aria-hidden="true">
              <span className="chain-dot" />
            </span>
            <ol>
              {CHAIN.map(([c, k]) => (
                <li key={c}>
                  <Glyph kind={k} className="chain-glyph" />
                  <span className="chain-name">{c}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="points" data-reveal>
            <span>Nothing lost.</span>
            <span>Nothing missed.</span>
          </p>
        </div>
      </section>

      {/* 8 ---------------------------------------------------------- close */}
      <section className="close" id="contact">
        <div className="sun-stage" data-reveal aria-hidden="true">
          <Mark className="sun" />
          <span className="rule-glow bright" />
        </div>
        <div className="wrap">
          <p className="kicker" data-reveal>
            An AI-Native Services Company
          </p>
          <h2 data-reveal>We help you do work faster and better.</h2>
          <div className="btns" data-reveal>
            <a className="btn btn-light" href="./contact.html">
              Let&rsquo;s discuss your next project
            </a>
          </div>
        </div>
        <footer>
          <Mark className="foot-mark" />
          <p>Horizon — finished work for interior design-and-build firms</p>
        </footer>
      </section>
    </div>
  )
}
