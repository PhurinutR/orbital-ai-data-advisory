import Reveal from '@/components/Reveal'

const ROWS = [
  { who: 'AI agencies', sells: 'Build hours', bias: 'Every problem looks like a project' },
  { who: 'Software vendors', sells: 'Licenses', bias: 'Every problem looks like their product' },
  { who: 'Orbital', sells: 'Answers', bias: 'None — advice is the whole business', highlight: true },
]

export default function Independence() {
  return (
    <section className="border-t border-white/10" aria-labelledby="independence-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">Why independent</p>
            <h2 id="independence-heading" className="font-display text-2xl leading-snug text-white md:text-4xl">
              Everyone else in the room is selling something
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-neutral-400">
              Ask an agency whether you need a custom AI system and the answer
              is always yes. Ask a vendor whether their tool fits and the demo
              is always impressive. Neither is lying — they’re just paid to
              see the question one way.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
              Orbital sells nothing but the answer itself. Sometimes the answer
              is "don’t buy anything yet, fix your data first" — and
              that’s a perfectly good outcome for us.
            </p>
          </Reveal>

          <Reveal>
            <div className="border border-white/15">
              <div className="grid grid-cols-3 gap-px bg-white/10 text-[11px] uppercase tracking-wider text-neutral-500">
                <div className="bg-[#0a0a0a] p-3">Who you ask</div>
                <div className="bg-[#0a0a0a] p-3">What they sell</div>
                <div className="bg-[#0a0a0a] p-3">Built-in bias</div>
              </div>
              {ROWS.map((r) => (
                <div
                  key={r.who}
                  className={`grid grid-cols-3 gap-px bg-white/10 text-[13px] ${
                    r.highlight ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  <div className={`bg-[#050505] p-3 md:p-4 ${r.highlight ? 'font-display text-electron' : ''}`}>{r.who}</div>
                  <div className="bg-[#050505] p-3 md:p-4">{r.sells}</div>
                  <div className="bg-[#050505] p-3 md:p-4">{r.bias}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
