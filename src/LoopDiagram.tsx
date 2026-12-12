/** The audit loop, drawn: four stations on a ring, a mark travelling clockwise through them. */
const STATIONS = [
  [180, 50],
  [310, 180],
  [180, 310],
  [50, 180],
]

export default function LoopDiagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 360" fill="none" aria-hidden="true">
      <circle className="ld-ring" cx="180" cy="180" r="130" />
      <circle className="ld-inner" cx="180" cy="180" r="96" strokeDasharray="2 6" />
      {[45, 135, 225, 315].map((a) => (
        <g key={a} transform={`rotate(${a} 180 180)`}>
          <path className="ld-arrow" transform="translate(310 180) rotate(90)" d="M-5 -6 1 0-5 6" />
        </g>
      ))}
      <g className="ld-orbit">
        <circle cx="180" cy="50" r="5" />
      </g>
      {STATIONS.map(([x, y], i) => (
        <g key={i} className="ld-station">
          <circle cx={x} cy={y} r="17" />
          <text x={x} y={y + 4.5} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}
