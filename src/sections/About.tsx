import Reveal from '@/components/Reveal'
import Logo from '@/components/Logo'

export default function About() {
  return (
    <section id="about" className="border-t border-white/10" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <Reveal>
            <Logo size={96} className="shrink-0" />
          </Reveal>
          <div>
            <Reveal>
              <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">Why "Orbital"</p>
              <h2 id="about-heading" className="font-display text-2xl leading-snug text-white md:text-4xl">
                It takes both spins
              </h2>
            </Reveal>
            <Reveal>
              <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-neutral-400">
                <p>
                  In quantum mechanics, an orbital is only complete when it
                  holds two electrons — one spin-up, one spin-down. Remove
                  either and the system collapses. Opposite orientations,
                  and <em className="text-neutral-200 not-italic">both are required</em>.
                </p>
                <p>
                  Data works the same way. Every company wants the clean
                  tables and the successful pilots — the spin-up data. But the
                  spin-down data is just as load-bearing: the messy records
                  show you exactly where your processes break, and the failed
                  pilot tells you where the ROI isn’t, before you scale the
                  mistake. Most firms quietly discard both. We think that’s
                  where the most expensive insights are thrown away.
                </p>
                <p>
                  Orbital was founded on the opposite habit: we read failures
                  as carefully as successes. Our advisors have built
                  production AI systems at frontier AI labs and delivered AI
                  engagements at global consulting firms — for banks,
                  exchanges, and automotive brands — and the pattern is always
                  the same: the companies that win are the ones whose advice
                  started from what’s actually happening, good data and bad.
                </p>
                <p>
                  And because we advise rather than build, discretion comes
                  naturally: NDAs before any document exchange, no client data
                  used for training, and anonymized materials are always
                  acceptable.
                </p>
              </div>
            </Reveal>
            <Reveal className="mt-8">
              <dl className="grid max-w-2xl grid-cols-1 gap-px bg-white/10 sm:grid-cols-3">
                {[
                  ['Spin-up', 'clean data, wins, what worked'],
                  ['Spin-down', 'messy data, failures, what it taught'],
                  ['Orbital', 'we read both — that’s the advice'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#050505] p-5">
                    <dt className="font-display text-sm text-white">{k}</dt>
                    <dd className="mt-1 text-[12px] text-neutral-500">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
