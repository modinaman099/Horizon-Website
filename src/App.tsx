import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Glyph, { type Kind } from './Glyph'
import LoopDiagram from './LoopDiagram'
import Walk, { at } from './Walk'
import Sample, { hasSample } from './Sample'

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

type Who = 'contractor' | 'individual' | 'institute'

const WHO: [Who, string, string, string][] = [
  ['contractor', 'Contractors', 'You win the bid. We do the backend work.', 'From finding the tender to filing it, with the drawings, BOQ and vendors in between.'],
  ['individual', 'Individuals', 'See your space before you build it.', 'Floor plans with design options, a 3D model you can walk through, and an early idea of material and cost.'],
  ['institute', 'Institutes', 'Need only the drawings? Order only the drawings.', 'Drawings and BIM models for your buildings, checked by a professional. Add an estimate or a BOQ when you need one.'],
]

const EVERYONE: Who[] = ['contractor', 'individual', 'institute']
const BIDDERS: Who[] = ['contractor']

// how: the file format the finished work arrives in (the usual one for that kind of work; owner to confirm each)
type Service = { kind: Kind; name: string; desc: string; items: string[]; how: string; who: Who[] }

// what we make, design first; within a group the services that have a sample to show come first
const GROUPS: { title: string; note?: string; services: Service[] }[] = [
  {
    title: 'Design and drawings',
    services: [
      { kind: 'plan', name: 'Floor plans and interior design', desc: 'Detailed floor plan drawings, with interior design options to choose from.', items: ['Floor plans', 'Layouts, elevations, sections', 'Detail drawings', 'Design options'], how: 'PDF and DWG', who: EVERYONE },
      { kind: 'mep', name: 'MEP BIM models', desc: 'Plumbing, fire, HVAC and electrical routed around the structure and coordinated in 3D, so problems show up on screen, not on site.', items: ['MEP BIM models', 'Coordination models', '3D views'], how: 'IFC model, with PDF views', who: EVERYONE },
      { kind: 'walk', name: 'Walkable 3D models', desc: 'Photo-realistic 3D models you or your client can walk through before anything is built.', items: ['Photo-realistic views', 'Walkthrough model'], how: 'JPG images and an MP4 video', who: EVERYONE },
    ],
  },
  {
    title: 'Quantities and buying',
    services: [
      { kind: 'buy', name: 'Procurement assistance', desc: 'Need something you have never bought before, like a cricket pitch? Or no time to call around? We find the vendors and compare them.', items: ['Vendor list with prices', 'Comparison with GST and delivery', 'Delivery timelines'], how: 'Excel sheet and PDF', who: ['contractor', 'individual'] },
      { kind: 'boq', name: 'Complete BOQ', desc: 'A full priced BOQ to bid with or budget from: a cost breakdown, with the best vendors and prices for most items.', items: ['Item-wise priced BOQ', 'Rate analysis', 'Best vendor per item', 'Abstract of cost'], how: 'Excel sheet and PDF', who: ['contractor', 'institute'] },
      { kind: 'qty', name: 'Material estimate', desc: 'From the drawings and measurements, the material the job will need, so you have a rough idea early.', items: ['Take-offs from drawings', 'Quantity sheets', 'Specification list'], how: 'Excel sheet and PDF', who: EVERYONE },
      { kind: 'phase', name: 'Phase-wise execution plan', desc: 'The work split into phases, from site work to when each order goes out, so material arrives on time. Built around your manpower on site.', items: ['Phase plan', 'Completion dates', 'Order dates', 'Procurement calendar'], how: 'Excel sheet and PDF', who: BIDDERS },
    ],
  },
  {
    title: 'Tenders',
    note: 'A client’s tender stays private, so these two samples only show the format.',
    services: [
      { kind: 'find', name: 'Tender discovery', desc: 'Answer a few questions about the work you take on. We scout the internet and send back the tenders that fit.', items: ['Matched tender list', 'Scope summary', 'Deadlines', 'Eligibility snapshot'], how: 'Excel sheet and PDF', who: BIDDERS },
      { kind: 'file', name: 'Tender filing', desc: 'We read the invitation document and build the whole tender file. Send your documents and it comes back ready to sign and upload. If not, we mark where each one goes.', items: ['Filled forms', 'Compiled annexures', 'Document checklist', 'Submission-ready pack'], how: 'PDF pack, ready to sign and upload', who: BIDDERS },
      { kind: 'check', name: 'Tender analysis', desc: 'No more reading a 250-page tender. We structure it, summarise it and flag the risky terms, so you know exactly what you are bidding on.', items: ['Structured summary', 'Scope breakdown', 'Risky terms flagged', 'Go / no-go view'], how: 'PDF report', who: BIDDERS },
    ],
  },
]

// self-check: a contractor is offered every service, and every hero card has a sample to show
if (import.meta.env.DEV) {
  const all = GROUPS.flatMap((g) => g.services)
  console.assert(all.length === 10 && all.every((s) => s.who.includes('contractor')), 'contractors must see all ten services')
}

// the hero's two stacks: [sample, label]
const CARDS: { cap: string; side: string; cards: [Kind, string][] }[] = [
  { cap: 'We design it', side: 'hc-l', cards: [['plan', 'Drawing sheet'], ['mep', 'MEP model'], ['walk', '3D walkthrough']] },
  { cap: 'We run the paperwork', side: 'hc-r', cards: [['find', 'Matched tenders'], ['buy', 'Vendor comparison'], ['boq', 'Priced BOQ'], ['file', 'Tender pack']] },
]

const LOOP = ['You tell us what you need', 'Our system drafts it', 'A professional audits and signs it', 'You get finished work']

// the three ways a firm holds a bid team together
const WAYS: [string, string][] = [
  ['Hire someone experienced', 'High salary, paid whether you have projects or not. Hard to earn it back.'],
  ['Train a newcomer', 'Months of training. Slow, makes mistakes, and can leave any day.'],
  ['Freelancers and people you know', 'Available when they are available. Nobody checks the work.'],
]

// one bid passing down the line: [sample, its name as on the hero cards, what it gives the next sheet]
const CHAIN: [Kind, string, string][] = [
  ['find', 'Matched tenders', 'give the scope'],
  ['plan', 'Drawing sheet', 'gives the quantities'],
  ['buy', 'Vendor comparison', 'gives the rates'],
  ['boq', 'Priced BOQ', 'gives the price bid'],
  ['file', 'Tender pack', 'ready to sign and upload'],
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
  // which audience the service list is narrowed to; null shows everything
  const [who, setWho] = useState<Who | null>(null)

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
          <a href="#who">Who it&rsquo;s for</a>
          <a href="#get">What you get</a>
          <a href="#loop">How it works</a>
          <a href="#contractors" onClick={() => setWho(null)}>For contractors</a>
        </nav>
        <a className="nav-cta" href="./contact.html">
          Let&rsquo;s talk
        </a>
      </header>

      {/* 1 ------------------------------------------- the room and its paperwork */}
      <Walk>
        <div className="beat beat-1">
          <div className="wrap">
            <p className="ai-badge">
              <span className="ai-dot" aria-hidden="true" />
              AI-native services company
            </p>
            <h1 className="wordmark">Horizon</h1>
            <p className="beat-lead">
              Drawings, MEP BIM models and 3D walkthroughs. Tenders, vendors, BOQs and filing. For contractors,
              individuals and institutes: finished, checked, delivered.
            </p>
            <span className="scroll-hint" aria-hidden="true">
              Scroll to see what you get
            </span>
          </div>
        </div>

        {/* each card lands as the page scrolls, and links to its full-size sample below */}
        {CARDS.map(({ cap, side, cards }, g) => (
          <div key={side} className={`hc-col ${side}`}>
            <p className="hc-cap" style={{ '--a': at(g * 3) } as CSSProperties}>{cap}</p>
            {cards.map(([kind, label], i) => (
              <a
                key={kind}
                className="hc"
                href={`#get-${kind}`}
                onClick={() => setWho(null)}
                style={{ '--a': at(g * 3 + i), '--r': `${((g * 3 + i) % 3) - 1}deg` } as CSSProperties}
              >
                <Sample kind={kind} />
                <span className="hc-name">{label}</span>
              </a>
            ))}
          </div>
        ))}

        {/* the line lands once every card is down */}
        <div className="beat beat-3">
          <h2 className="end-line">We find the work, draw it, price it and file it.</h2>
        </div>
      </Walk>

      {/* 2 --------------------------------------------------- who it is for */}
      <section className="sec" id="who">
        <div className="wrap">
          <Head label="Who it&rsquo;s for" />
          <h2 className="measure" data-reveal>
            Take the whole chain, or only the drawings.
          </h2>
          <div className="who" data-reveal>
            {WHO.map(([id, name, promise, text]) => (
              <button key={id} type="button" aria-pressed={who === id} onClick={() => setWho(who === id ? null : id)}>
                <span className="who-name">{name}</span>
                <span className="who-promise">{promise}</span>
                <span className="who-text">{text}</span>
              </button>
            ))}
          </div>
          <p className="who-note" aria-live="polite">
            {who
              ? `Showing what we do for ${WHO.find(([id]) => id === who)![1].toLowerCase()}. Press it again to see everything.`
              : 'Showing everything we do. Pick one to see only what applies to you.'}
          </p>
        </div>
      </section>

      {/* 3 --------------------------------------------------- what you get */}
      <section className="get" id="get">
        <div className="wrap">
          <Head label="What you get" />
          <h2 className="measure" data-reveal>
            See the work before you order it.
          </h2>
          <p className="lead" data-reveal>
            The samples here are stand-ins. The projects, vendors and prices in them are made up.
          </p>

          {GROUPS.map(({ title, note, services }) => (
            <div key={title} className="grp" hidden={!!who && !services.some((s) => s.who.includes(who))}>
              <h3 className="grp-title" data-reveal>{title}</h3>
              {note && <p className="grp-note" data-reveal>{note}</p>}
              <ul className="plates">
                {services.map((s) => (
                  <li key={s.kind} id={`get-${s.kind}`} className={s.kind === 'plan' ? 'plate plate-wide' : 'plate'} hidden={!!who && !s.who.includes(who)} data-reveal>
                    {hasSample(s.kind) ? <Sample kind={s.kind} className="fig" /> : <Glyph kind={s.kind} className="s-glyph" />}
                    <div>
                      <h4 className="s-name">{s.name}</h4>
                      <p className="s-desc">{s.desc}</p>
                      <ul className="s-items">
                        {s.items.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      <p className="s-how">Format: {s.how}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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

      {/* 5 ------- the case for contractors, in one section; put away while another audience is picked */}
      <section className="sec" id="contractors" hidden={!!who && who !== 'contractor'}>
        <div className="wrap">
          <Head label="For contractors" />
          <h2 className="measure" data-reveal>
            Every project means running a team.
          </h2>
          <p className="lead" data-reveal>
            Designers, MEP engineers, 3D artists, quantity surveyors, and someone to chase vendors and fill the bid.
            Most firms hold that together in one of three ways. Or you just send it to us.
          </p>
          <div className="ways" data-reveal>
            <ul className="ways-list">
              {WAYS.map(([t, d]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
            <div className="ways-us">
              <Mark className="ways-mark" />
              <div>
                <h3>Horizon</h3>
                <p>
                  A per-project rate. Every deliverable checked and signed by a professional. Nobody to hire, train or
                  lose.
                </p>
              </div>
            </div>
          </div>

          <h3 className="chain-head" data-reveal>
            One team does all of it, so nothing is lost on the way.
          </h3>
          {/* each sheet opens its full-size sample above */}
          <ol className="chain" data-reveal>
            {CHAIN.map(([kind, name, gives]) => (
              <li key={kind}>
                <a className="chain-sheet" href={`#get-${kind}`}>
                  <Sample kind={kind} className="fig" />
                </a>
                <p className="chain-cap">
                  <b>{name}</b> {gives}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 ---------------------------------------------------------- close */}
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
          <p>Horizon — drawings, models, BOQs and tenders for contractors, individuals and institutes</p>
        </footer>
      </section>
    </div>
  )
}
