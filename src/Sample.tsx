/**
 * Stand-in deliverables, drawn in SVG so one drawing works as a hero thumbnail and as a full sample.
 * Every project, vendor and price here is made up, and every sample carries a "Sample" tag.
 */
import type { ReactElement, ReactNode } from 'react'
import type { Kind } from './Glyph'

// To show a real deliverable, put the file in public/samples and name it here, e.g. plan: './samples/plan.jpg'
const REAL: Partial<Record<Kind, string>> = {}

// the page's tokens, repeated because SVG attributes cannot read CSS variables everywhere
const INK = '#0e1418', QUIET = 'rgba(14,20,24,0.5)', RULE = 'rgba(14,20,24,0.16)', SHEET = '#fffdf8'
const ACC = '#b9532c', TEAL = '#3b6f7c', GOLD = '#c08832', BLUE = '#4f6fa0', CONC = '#cfc8ba'

const ALT: Partial<Record<Kind, string>> = {
  plan: 'Sample drawing sheet: a furniture layout plan of an office floor with grid lines, dimensions and a title block.',
  mep: 'Sample MEP model view: ducts, sprinkler pipes, a cable tray and plumbing routed around the columns of one floor.',
  walk: 'Sample walkthrough view: a furnished office interior with a small floor map showing where the viewer stands.',
  find: 'Sample matched tender list: four tenders with value, closing date and how well each fits.',
  buy: 'Sample vendor comparison: three vendors compared on rate, GST, delivery and landed cost.',
  boq: 'Sample priced BOQ: four items with quantity, unit, rate and amount, and a total.',
  file: 'Sample tender submission pack: a checklist of documents, four ready and one waiting for a signature.',
}

function Tag({ solid }: { solid?: boolean }) {
  return (
    <g>
      <rect x="418" y="15" width="48" height="17" rx="8.5" fill={solid ? SHEET : 'none'} stroke={ACC} strokeWidth="0.8" />
      <text x="442" y="26.8" textAnchor="middle" fontSize="8.5" fill={ACC}>Sample</text>
    </g>
  )
}

/** A document page: title, one line under it, then whatever the document holds. */
function Doc({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <>
      <rect width="480" height="300" fill={SHEET} />
      <text x="16" y="30" fontSize="13" fontWeight="700" fill={INK}>{title}</text>
      <text x="16" y="46" fontSize="8" className="m" fill={QUIET}>{sub}</text>
      <Tag />
      {children}
    </>
  )
}

/** A ruled table. xs: where each column sits; a negative x means "right-align at that x". */
function Rows({ xs, head, rows, best, step = 30 }: { xs: number[]; head: string[]; rows: string[][]; best?: number; step?: number }) {
  const cell = (t: string, i: number, y: number, size: number, fill: string, bold?: boolean) => (
    <text key={i} x={Math.abs(xs[i])} y={y} textAnchor={xs[i] < 0 ? 'end' : 'start'} fontSize={size} fill={fill} fontWeight={bold ? 700 : 400}>
      {t}
    </text>
  )
  return (
    <g>
      <g className="m">{head.map((h, i) => cell(h, i, 74, 7.5, QUIET))}</g>
      <path d="M16 81h448" stroke={INK} strokeWidth="0.8" />
      {rows.map((r, j) => {
        const y = 104 + j * step
        return (
          <g key={j}>
            {j === best && <rect x="10" y={y - 19} width="460" height={step} fill={ACC} opacity="0.1" />}
            {r.map((t, i) => cell(t, i, y, 11, INK, j === best))}
            <path d={`M16 ${y + step - 19}h448`} stroke={RULE} strokeWidth="0.6" />
          </g>
        )
      })}
    </g>
  )
}

/* ------------------------------------------------------------ the drawing sheet */
const GX = [50, 146, 242, 338]
const GY = [60, 150, 240]

function Desks({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y}h84v20h-84zM${x} ${y + 10}h84M${x + 21} ${y}v20M${x + 42} ${y}v20M${x + 63} ${y}v20`} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <circle cx={x + 10.5 + k * 21} cy={y - 5} r="2.6" />
          <circle cx={x + 10.5 + k * 21} cy={y + 25} r="2.6" />
        </g>
      ))}
    </g>
  )
}

function Plan() {
  return (
    <>
      <rect width="480" height="300" fill={SHEET} />
      <path d="M8 8h464v284H8zM372 8v284M372 200h100M372 230h100M372 252h100M372 272h100M422 252v20" fill="none" stroke={INK} strokeWidth="0.8" />

      {/* grid lines and their bubbles */}
      <g stroke={INK} strokeWidth="0.3" strokeDasharray="6 2 1 2" fill="none">
        {GX.map((x) => <path key={x} d={`M${x} 45V248`} />)}
        {GY.map((y) => <path key={y} d={`M37 ${y}H346`} />)}
      </g>
      <g className="m" fontSize="7" fill={INK} textAnchor="middle">
        {GX.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="38" r="7" fill={SHEET} stroke={INK} strokeWidth="0.5" />
            <text x={x} y="40.6">{'ABCD'[i]}</text>
          </g>
        ))}
        {GY.map((y, i) => (
          <g key={y}>
            <circle cx="30" cy={y} r="7" fill={SHEET} stroke={INK} strokeWidth="0.5" />
            <text x="30" y={y + 2.6}>{i + 1}</text>
          </g>
        ))}
      </g>

      {/* shell: walls, the window band on the far wall, columns */}
      <path d="M50 60h288v180H50z" fill="none" stroke={INK} strokeWidth="3" />
      {[62, 158, 254].map((x) => (
        <g key={x}>
          <path d={`M${x} 60h72`} stroke={SHEET} strokeWidth="3.6" />
          <path d={`M${x} 58.8h72M${x} 61.2h72`} stroke={INK} strokeWidth="0.5" />
        </g>
      ))}
      <path d="M262 240h16" stroke={SHEET} strokeWidth="3.6" />
      {GX.map((x) => GY.map((y) => <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill={INK} />))}

      {/* partitions and door swings */}
      <g fill="none" stroke={INK} strokeWidth="1.4">
        <path d="M122 60v58M50 118h46M112 118h10" />
        <path d="M266 60v36M266 112v20h72" />
        <path d="M296 240v-44h42" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="0.5">
        <path d="M96 118v16a16 16 0 0 0 16-16" />
        <path d="M266 96h-16a16 16 0 0 0 16 16" />
        <path d="M262 240v-16a16 16 0 0 1 16 16" />
      </g>

      {/* furniture */}
      <g fill="none" stroke={INK} strokeWidth="0.6" opacity="0.75">
        <path d="M60 84h34v13H60z" />
        <circle cx="77" cy="103" r="3" />
        <rect x="284" y="80" width="36" height="34" rx="6" />
        {[[279, 88], [279, 105], [325, 88], [325, 105], [302, 75]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />)}
        <path d="M322 200h12v36h-12z" />
        <Desks x={152} y={76} />
        <Desks x={152} y={112} />
        <Desks x={64} y={172} />
        <Desks x={64} y={208} />
        <Desks x={160} y={172} />
        <Desks x={160} y={208} />
      </g>
      <g className="m" fontSize="6.5" fill={INK}>
        <text x="58" y="75">CABIN</text>
        <text x="285" y="127">MEETING</text>
        <text x="300" y="208">PANTRY</text>
      </g>

      {/* dimensions, in mm */}
      <g stroke={ACC} strokeWidth="0.5" fill="none">
        <path d="M50 256h288M50 270h288M352 60v180" />
        {GX.map((x) => <path key={x} d={`M${x - 3} 259l6-6`} />)}
        <path d="M47 273l6-6M335 273l6-6" />
        {GY.map((y) => <path key={y} d={`M349 ${y + 3}l6-6`} />)}
      </g>
      <g className="m" fontSize="6.5" fill={ACC} textAnchor="middle">
        <text x="98" y="253">9600</text>
        <text x="194" y="253">9600</text>
        <text x="290" y="253">9600</text>
        <text x="194" y="267.5">28 800</text>
        <text transform="translate(349.5 105) rotate(-90)">9000</text>
        <text transform="translate(349.5 195) rotate(-90)">9000</text>
      </g>

      {/* title block */}
      <Tag />
      <text x="380" y="62" fontSize="12" fontWeight="700" fill={INK}>Horizon</text>
      <g className="m" fontSize="6.2" fill={QUIET}>
        <text x="380" y="84">All dimensions in mm.</text>
        <text x="380" y="94">Do not scale.</text>
        <text x="380" y="104">Check on site.</text>
        <text x="380" y="211">PROJECT</text>
        <text x="380" y="240">DRAWING</text>
        <text x="380" y="260">SCALE</text>
        <text x="427" y="260">SHEET</text>
        <text x="380" y="280">CHECKED</text>
      </g>
      <g fontSize="8" fontWeight="700" fill={INK}>
        <text x="380" y="223">Sample office fit-out</text>
        <text x="380" y="248.5" fontSize="7.5">Furniture layout plan</text>
        <text x="380" y="268.5">1:100</text>
        <text x="427" y="268.5">A-101</text>
        <text x="380" y="288.5" fill={ACC}>Signed</text>
      </g>
      <g stroke={INK} strokeWidth="0.6" fill="none">
        <circle cx="422" cy="156" r="13" />
        <path d="M422 145l4.5 16-4.5-4-4.5 4z" fill={INK} />
      </g>
      <text x="422" y="138" textAnchor="middle" fontSize="7" className="m" fill={INK}>N</text>
    </>
  )
}

/* ---------------------------------------------------------------- the MEP model */
type Box = [x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, color: string]

const iso = (x: number, y: number, z: number) =>
  `${(166 + (x - y) * 16.5).toFixed(1)},${(100 + (x + y) * 9.5 - z).toFixed(1)}`

const dim = (hex: string, f: number) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('')

const BRANCH = [2, 6, 10]
const DROPS = [1, 3, 5, 7, 9, 11]
const COLS = [0, 4, 8, 12].flatMap((x) => [0, 4, 8].map((y): Box => [x - 0.22, y - 0.22, 0, x + 0.22, y + 0.22, 56, CONC]))

// one floor's services, each run kept clear of the columns and of the runs it crosses
const RUNS: Box[] = [
  [0.6, 1.5, 40, 11.4, 2.5, 50, TEAL], // main supply duct
  ...BRANCH.flatMap((x): Box[] => [
    [x - 0.3, 0.5, 42, x + 0.3, 1.5, 48, TEAL],
    [x - 0.3, 2.5, 42, x + 0.3, 6.9, 48, TEAL],
    [x - 0.45, 0.4, 38, x + 0.45, 1.1, 42, '#8fb3bb'], // diffusers
    [x - 0.45, 6.4, 38, x + 0.45, 7.3, 42, '#8fb3bb'],
  ]),
  [0.6, 5.33, 52, 11.6, 5.47, 54, ACC], // sprinkler main, over the branch ducts
  ...DROPS.flatMap((x): Box[] => [
    [x - 0.07, 3, 52, x + 0.07, 7.6, 54, ACC],
    [x - 0.12, 3.5, 49, x + 0.12, 3.74, 52, ACC],
    [x - 0.12, 6.5, 49, x + 0.12, 6.74, 52, ACC],
  ]),
  [0.6, 7.2, 44, 11.4, 7.6, 45.5, GOLD], // cable tray
  [11.2, 0.6, 30, 11.36, 7, 32, BLUE], // plumbing run and its riser
  [11.2, 0.6, 0, 11.36, 0.76, 30, BLUE],
]

// cut long runs into short pieces so sorting back-to-front hides what should be hidden
const PIECES = [...COLS, ...RUNS]
  .flatMap(([x0, y0, z0, x1, y1, z1, c]): Box[] => {
    const alongX = x1 - x0 >= y1 - y0
    const n = Math.max(1, Math.ceil(alongX ? x1 - x0 : y1 - y0))
    return Array.from({ length: n }, (_, i): Box =>
      alongX
        ? [x0 + ((x1 - x0) * i) / n, y0, z0, x0 + ((x1 - x0) * (i + 1)) / n, y1, z1, c]
        : [x0, y0 + ((y1 - y0) * i) / n, z0, x1, y0 + ((y1 - y0) * (i + 1)) / n, z1, c],
    )
  })
  .sort((a, b) => a[0] + a[3] + a[1] + a[4] - (b[0] + b[3] + b[1] + b[4]) || a[2] - b[2])

const LEGEND: [string, string][] = [['HVAC duct', TEAL], ['Fire sprinkler', ACC], ['Cable tray', GOLD], ['Plumbing', BLUE], ['Structure', CONC]]

function Mep() {
  return (
    <>
      <rect width="480" height="300" fill={SHEET} />
      <text x="16" y="30" fontSize="13" fontWeight="700" fill={INK}>Coordinated MEP model</text>
      <text x="16" y="46" fontSize="8" className="m" fill={QUIET}>Level 1 ceiling services</text>
      <Tag />
      <polygon points={[iso(-0.5, -0.5, 0), iso(12.5, -0.5, 0), iso(12.5, 8.5, 0), iso(-0.5, 8.5, 0)].join(' ')} fill="#ece7dc" stroke={INK} strokeWidth="0.5" />
      <g stroke={RULE} strokeWidth="0.6">
        {[4, 8].map((x) => <polyline key={x} points={`${iso(x, 0, 0)} ${iso(x, 8, 0)}`} />)}
        <polyline points={`${iso(0, 4, 0)} ${iso(12, 4, 0)}`} />
      </g>
      {PIECES.map(([x0, y0, z0, x1, y1, z1, c], i) => (
        <g key={i} stroke={dim(c, 0.6)} strokeWidth="0.35" strokeLinejoin="round">
          <polygon fill={dim(c, 0.82)} points={[iso(x0, y1, z1), iso(x1, y1, z1), iso(x1, y1, z0), iso(x0, y1, z0)].join(' ')} />
          <polygon fill={dim(c, 0.68)} points={[iso(x1, y0, z1), iso(x1, y1, z1), iso(x1, y1, z0), iso(x1, y0, z0)].join(' ')} />
          <polygon fill={c} points={[iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)].join(' ')} />
        </g>
      ))}
      {/* where the sprinkler main crosses a branch duct */}
      <circle cx={iso(6, 5.4, 51).split(',')[0]} cy={iso(6, 5.4, 51).split(',')[1]} r="10" fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="2.5 2" />
      <g fontSize="8.5" fill={INK}>
        {LEGEND.map(([t, c], i) => (
          <g key={t}>
            <rect x="388" y={92 + i * 17} width="11" height="7" fill={c} />
            <text x="405" y={98.6 + i * 17}>{t}</text>
          </g>
        ))}
        <circle cx="393.5" cy="181" r="5" fill="none" stroke={INK} strokeWidth="0.8" strokeDasharray="2.5 2" />
        <text x="405" y="184">Clash checked</text>
      </g>
    </>
  )
}

/* ------------------------------------------------------- the rest of the samples */
const DRAWN: Partial<Record<Kind, () => ReactElement>> = {
  plan: Plan,
  mep: Mep,
  walk: () => (
    <>
      {/* a tighter crop of the hero render, so the card does not repeat the room behind it */}
      <image href="./build/hero-960.jpg" x="-330" y="-150" width="840" height="560" />
      <rect x="14" y="15" width="104" height="17" rx="8.5" fill={SHEET} />
      <text x="66" y="26.8" textAnchor="middle" fontSize="8.5" fill={INK}>Walkthrough view</text>
      <Tag solid />
      <rect x="14" y="214" width="104" height="72" rx="2" fill={SHEET} />
      <path d="M22 222h88v56H22zM50 222v22M84 256v22" fill="none" stroke={INK} strokeWidth="0.8" />
      <path d="M30 270h36v-30h34" fill="none" stroke={ACC} strokeWidth="0.9" strokeDasharray="3 2.5" />
      <path d="M66 254l14-9v18z" fill={ACC} opacity="0.3" />
      <circle cx="66" cy="254" r="3.2" fill={ACC} />
    </>
  ),
  find: () => (
    <Doc title="Tenders matched to your profile" sub="Sorted by fit">
      <Rows
        xs={[16, -318, -388]}
        head={['TENDER', 'VALUE', 'CLOSES IN']}
        rows={[
          ['Office interior fit-out, 2,400 m²', '₹3.8 Cr', '14 days'],
          ['Hospital wing interiors with MEP', '₹6.1 Cr', '21 days'],
          ['School block renovation', '₹1.2 Cr', '9 days'],
          ['Bank branch fit-outs, 3 sites', '₹85 L', '6 days'],
        ]}
      />
      <text x="464" y="74" textAnchor="end" fontSize="7.5" className="m" fill={QUIET}>FIT</text>
      {[5, 4, 4, 3].map((n, j) =>
        [0, 1, 2, 3, 4].map((k) => <rect key={`${j}-${k}`} x={410 + k * 11} y={96 + j * 30} width="8" height="9" fill={k < n ? ACC : RULE} />),
      )}
      <text x="16" y="240" fontSize="8" className="m" fill={QUIET}>Each one comes with a scope summary and an eligibility check.</text>
    </Doc>
  ),
  buy: () => (
    <Doc title="Vendor comparison: gypsum board, 12.5 mm" sub="1,200 m², delivered to site">
      <Rows
        xs={[16, -190, -270, -350, -464]}
        head={['VENDOR', 'RATE / M²', 'GST 18%', 'DELIVERY', 'LANDED COST']}
        rows={[
          ['Vendor A', '₹265.00', '₹47.70', '5 days', '₹3,75,240'],
          ['Vendor B', '₹248.00', '₹44.64', '9 days', '₹3,51,168'],
          ['Vendor C', '₹272.00', '₹48.96', '3 days', '₹3,85,152'],
        ]}
        best={1}
      />
      <text x="16" y="212" fontSize="10" fontWeight="700" fill={ACC}>Vendor B has the lowest landed cost.</text>
      <text x="16" y="228" fontSize="8" className="m" fill={QUIET}>Vendor C delivers 6 days sooner for ₹33,984 more.</text>
    </Doc>
  ),
  boq: () => (
    <Doc title="Bill of quantities: interior works" sub="Sample office fit-out">
      <Rows
        xs={[16, 48, -306, 314, -392, -464]}
        head={['ITEM', 'DESCRIPTION', 'QTY', 'UNIT', 'RATE ₹', 'AMOUNT ₹']}
        rows={[
          ['1.1', 'Gypsum partition, 75 mm stud', '140', 'm²', '1,150', '1,61,000'],
          ['1.2', 'Toughened glass partition, 12 mm', '60', 'm²', '4,800', '2,88,000'],
          ['2.1', 'False ceiling, mineral fibre tile', '480', 'm²', '780', '3,74,400'],
          ['3.1', 'Vinyl flooring, 2 mm', '500', 'm²', '950', '4,75,000'],
        ]}
      />
      <path d="M300 222h164" stroke={INK} strokeWidth="0.8" />
      <text x="392" y="240" textAnchor="end" fontSize="8" className="m" fill={QUIET}>CARRIED TO ABSTRACT</text>
      <text x="464" y="240" textAnchor="end" fontSize="11" fontWeight="700" fill={INK}>12,98,400</text>
    </Doc>
  ),
  file: () => (
    <Doc title="Tender submission pack" sub="Document checklist">
      {[
        ['Technical bid forms', 'Filled'],
        ['Annexures A to F', 'Compiled'],
        ['Price bid, from the BOQ', 'Filled'],
        ['Experience and turnover certificates', 'Placed'],
        ['Declaration on letterhead', 'Needs your signature'],
      ].map(([doc, state], j) => {
        const y = 84 + j * 32
        const ok = j < 4
        return (
          <g key={doc}>
            <circle cx="26" cy={y - 3.5} r="7.5" fill={ok ? INK : 'none'} stroke={ok ? INK : ACC} strokeWidth="1" />
            {ok ? <path d={`M22.5 ${y - 3.5}l2.5 2.6 4.6-5.2`} fill="none" stroke={SHEET} strokeWidth="1.3" /> : <path d={`M26 ${y - 7.5}v4.8M26 ${y - 0.4}v0.2`} stroke={ACC} strokeWidth="1.4" strokeLinecap="round" />}
            <text x="44" y={y} fontSize="11" fill={INK}>{doc}</text>
            <text x="464" y={y} textAnchor="end" fontSize="9.5" fontWeight={ok ? 400 : 700} fill={ok ? QUIET : ACC}>{state}</text>
            <path d={`M16 ${y + 13}h448`} stroke={RULE} strokeWidth="0.6" />
          </g>
        )
      })}
      <text x="16" y="262" fontSize="10" fontWeight="700" fill={INK}>4 of 5 ready to upload. 1 needs you.</text>
    </Doc>
  ),
}

export const hasSample = (kind: Kind) => kind in DRAWN

export default function Sample({ kind, className }: { kind: Kind; className?: string }) {
  const Art = DRAWN[kind]
  if (!Art) return null
  if (REAL[kind]) return <img className={className} src={REAL[kind]} alt={ALT[kind]} loading="lazy" />
  return (
    <svg className={`sm ${className ?? ''}`} viewBox="0 0 480 300" role="img" aria-label={ALT[kind]}>
      <Art />
    </svg>
  )
}
