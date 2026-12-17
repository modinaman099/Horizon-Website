/**
 * "How it works" as one line that changes hand four times:
 * asked for (dashed), measured out by the system (a scale bar), signed by a person, delivered (solid).
 * Each piece fills its column edge to edge, so side by side the four read as a single line.
 */
const BLOCK = 269 / 10

// a signature, starting and ending on the line so it joins the pieces beside it
const SIGNATURE =
  'M0 40C10 40 16 34 22 22S36 4 40 16 30 60 22 54 34 20 50 14 64 30 58 44 48 56 60 46 76 22 84 26 82 44 90 42 104 24 112 28 108 44 118 42 136 26 146 30 150 46 166 38C196 24 232 46 269 40'

export default function Line({ step }: { step: number }) {
  return (
    <svg className="loop-line" viewBox="0 0 269 70" fill="none" stroke="currentColor" aria-hidden="true" data-draw>
      {step === 0 && (
        <>
          <circle cx="5" cy="40" r="5" fill="currentColor" stroke="none" />
          <path d="M14 40H269" strokeWidth="1.6" strokeDasharray="3 8" />
        </>
      )}
      {step === 1 && (
        <>
          {Array.from({ length: 5 }, (_, k) => <rect key={k} x={k * 2 * BLOCK} y="33" width={BLOCK} height="14" fill="currentColor" stroke="none" />)}
          <path d="M0 33H269M0 47H269M269 33V47" strokeWidth="1" />
        </>
      )}
      {step === 2 && <path className="sig" d={SIGNATURE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
      {step === 3 && <path d="M0 40H252M238 28l14 12-14 12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
