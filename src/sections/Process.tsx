import Reveal from '@/components/Reveal'

const STEPS = [
  {
    id: '01',
    title: 'Book a call',
    body: 'Thirty minutes, free. You describe the situation; we tell you honestly whether we can help — and if we can\u2019t, we\u2019ll say so and point you somewhere useful.',
  },
  {
    id: '02',
    title: 'We analyze',
    body: 'Under NDA, we review your processes, data, and constraints. Senior AI architects do the work — the analysis is never handed to juniors.',
  },
  {
    id: '03',
    title: 'You get the answer',
    body: 'A written, prioritized deliverable you own. Implement it with any vendor, your own team, or no one. The advice doesn\u2019t expire when the engagement does.',
  },
]

export default function Process() {
  return (
    <section id="process" className="border-t border-white/10" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">Process</p>
          <h2 id="process-heading" className="max-w-2xl font-display text-2xl leading-snug text-white md:text-4xl">
            Three steps. No mystery.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {STEPS.map((s) => (
            <Reveal key={s.id} className="bg-[#050505]">
              <li className="h-full p-6 md:p-8">
                <span className="font-display text-2xl text-white/20">{s.id}</span>
                <h3 className="mt-4 font-display text-base text-white">{s.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-400">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-8">
          <p className="text-[13px] text-neutral-500">
            <span className="text-electron">Note:</span> we advise only. No
            implementation, no reselling, no lock-in — when you’re ready to
            build, we help you choose and supervise whoever builds it.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
