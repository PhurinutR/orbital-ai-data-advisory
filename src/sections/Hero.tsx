import { lazy, Suspense } from 'react'

// three.js is heavy — split it out of the initial bundle; the CSS poster
// inside OrbitalCanvas (and the hero copy) shows while the chunk loads.
const OrbitalCanvas = lazy(() => import('@/components/OrbitalCanvas'))

const CTA =
  'mailto:hello@orbitaldataadvisory.com?subject=Free%2030-min%20AI%20assessment'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-dvh items-center overflow-hidden">
      <Suspense fallback={null}>
        <OrbitalCanvas />
      </Suspense>

      {/* corner-anchored copy, like the reference — content lives in the DOM */}
      <div className="pointer-events-none relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-rows-[1fr_auto] px-4 pb-10 pt-28 md:px-6">
        <div className="max-w-xl">
          <p className="mb-4 text-[12px] uppercase tracking-[0.25em] text-electron">
            Independent · Vendor-neutral
          </p>
          <h1 className="font-display text-3xl leading-[1.15] text-white md:text-5xl">
            Where AI actually pays off<span className="blink-cursor" />
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-400 [text-shadow:0_1px_10px_#050505,0_0_24px_#050505] md:text-base">
            Orbital is an AI &amp; data advisory for mid-market companies. We
            tell you what to do with AI — before you spend money building the
            wrong thing.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="text-[12px] leading-relaxed text-neutral-500">
            one orbital · two spins · both required —
            <br />
            good data and bad data both tell the truth
            <br />
            <span className="text-neutral-600">advice only — no implementation, no reselling, no lock-in</span>
          </p>
          <div className="pointer-events-auto flex flex-col items-start gap-3 md:items-end">
            <a
              href={CTA}
              className="inline-flex items-center gap-3 border border-white/30 bg-[#050505]/60 px-6 py-3.5 font-display text-sm text-white backdrop-blur-sm transition-colors duration-200 hover:border-electron hover:text-electron md:text-base"
            >
              Book a free 30-min assessment
              <span aria-hidden="true">→</span>
            </a>
            <span className="text-[12px] text-neutral-500">No pitch. No obligation. A real answer.</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 text-center text-[11px] tracking-[0.3em] text-neutral-600">
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  )
}
