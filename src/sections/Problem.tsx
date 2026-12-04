import Reveal from '@/components/Reveal'

const FAILURES = [
  {
    id: '01',
    title: 'Tools before problems',
    body: 'A vendor demo impresses the board, licenses get signed, and twelve months later nobody can name the business problem it solved. The tool was never the hard part.',
  },
  {
    id: '02',
    title: 'Pilots without a success metric',
    body: 'A proof-of-concept runs with no agreed definition of "working". It can neither succeed nor fail, so it just… continues, consuming budget and goodwill.',
  },
  {
    id: '03',
    title: 'A pitch mistaken for a strategy',
    body: 'The roadmap is whatever the last salesperson described. Every vendor says their product is the answer — because that is their answer, not yours.',
  },
]

export default function Problem() {
  return (
    <section className="border-t border-white/10" aria-labelledby="problem-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">The problem</p>
          <h2 id="problem-heading" className="max-w-2xl font-display text-2xl leading-snug text-white md:text-4xl">
            Most AI budgets die the same three deaths
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] text-neutral-400">
            Industry surveys keep finding the same thing: the majority of AI
            pilots never reach production. Not because the technology fails —
            because the decision-making does. We exist to fix the
            decision-making — and we start by reading the failures as data,
            not as embarrassments to delete.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {FAILURES.map((f) => (
            <Reveal key={f.id} className="bg-[#050505]">
              <div className="h-full p-6 md:p-8">
                <span className="font-display text-sm text-electron">{f.id}</span>
                <h3 className="mt-4 font-display text-base leading-snug text-white">{f.title}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-neutral-400">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
