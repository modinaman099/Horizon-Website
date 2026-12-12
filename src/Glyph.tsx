/**
 * One drawn sheet per kind of deliverable, in the same hairline language as the plan.
 * Shared by the schedule and the chain so the page reads as one drawing set.
 */
import type { ReactElement } from 'react'

export type Kind = 'find' | 'check' | 'plan' | 'mep' | 'walk' | 'qty' | 'boq' | 'phase' | 'buy' | 'file'

const INNER: Record<Kind, ReactElement> = {
  find: (
    <>
      <path d="M14 26h30M14 32h24M14 38h28" />
      <circle cx="38" cy="54" r="9" />
      <path d="M44.5 60.5 52 68" />
    </>
  ),
  check: (
    <>
      <path d="M14 26h6v6h-6zM14 40h6v6h-6zM14 54h6v6h-6z" />
      <path d="M15.5 29l1.6 1.6 3-3.4M15.5 43l1.6 1.6 3-3.4" />
      <path d="M25 29h22M25 43h18M25 57h20" />
    </>
  ),
  plan: (
    <>
      <path d="M13 23h38v40H13z" />
      <path d="M31 23v18M13 45h12M31 51v12" />
      <path d="M25 45a6 6 0 0 1 6 6" />
    </>
  ),
  mep: (
    <>
      <path d="M12 28h28a6 6 0 0 1 6 6v30" />
      <path d="M12 38h18a6 6 0 0 1 6 6v20" />
      <path d="M12 50h40M12 58h40" />
    </>
  ),
  walk: (
    <>
      <path d="M32 24l18 10v20L32 64 14 54V34z" />
      <path d="M14 34l18 10 18-10M32 44v20" />
    </>
  ),
  qty: (
    <>
      <path d="M13 24h38M13 32h38M13 40h38M13 48h38M13 56h38M13 64h38" />
      <path d="M38 24v40" />
    </>
  ),
  boq: (
    <>
      <path d="M13 22h38v8H13z" />
      <path d="M13 38h38M13 46h38M13 54h38M13 62h38" />
      <path d="M29 30v34M40 30v34" />
    </>
  ),
  phase: (
    <>
      <path d="M13 24v40" />
      <path d="M15 27h16v5H15zM23 37h15v5H23zM31 47h13v5H31zM38 57h12v5H38z" />
    </>
  ),
  buy: (
    <>
      <circle cx="17" cy="29" r="3" />
      <circle cx="17" cy="42" r="3" />
      <circle cx="17" cy="55" r="3" />
      <path d="M24 29h16M24 42h20M24 55h14" />
      <path d="M44 29h5M48 42h3M42 55h7" />
    </>
  ),
  file: (
    <>
      <path d="M14 26h30M14 32h26M14 38h28" />
      <circle cx="32" cy="55" r="8" />
      <path d="M28.5 55l2.4 2.4 4.6-5" />
    </>
  ),
}

export default function Glyph({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 80" fill="none" aria-hidden="true">
      {kind === 'file' && <path className="g-back" d="M10 8h40l12 12v56" />}
      <path className="g-sheet" d="M6 4h40l12 12v60H6z" />
      <path d="M46 4v12h12" />
      <g className="g-in">{INNER[kind]}</g>
    </svg>
  )
}
