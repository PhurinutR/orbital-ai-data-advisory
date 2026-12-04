import Reveal from '@/components/Reveal'

// NOTE: keep these answers in sync with the FAQ JSON-LD in index.html
const FAQS = [
  {
    q: 'Do you build AI systems?',
    a: 'No — by design. We advise only, so our incentives stay aligned with yours. When you are ready to build, we help you choose and supervise the right vendor.',
  },
  {
    q: 'What size of company do you work with?',
    a: 'Typically 100 to 2,000 employees — companies big enough to feel the pain of manual work, but without an in-house AI team. Large enough to need AI, small enough that the big firms ignore you.',
  },
  {
    q: 'Which industries do you cover?',
    a: 'Our deepest experience is in financial services, professional services, and manufacturing and automotive. The underlying questions — where AI pays off, which vendor to trust, what to do first — apply to any data-heavy operation.',
  },
  {
    q: 'How is this different from a Big-4 consultancy?',
    a: 'Senior people do the actual work, scope and price are fixed up front, and you get a written deliverable you own. No partner hand-off to juniors, no open-ended billing.',
  },
  {
    q: 'What do we receive in writing?',
    a: 'Every engagement ends with a written deliverable you keep: an assessment report, a vendor evaluation scorecard, or a prioritized AI roadmap with realistic cost ranges.',
  },
  {
    q: 'Is our data safe with you?',
    a: 'We sign an NDA before any document exchange, we never train models on client data, and we are happy to work from anonymized or redacted materials.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="border-t border-white/10" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">FAQ</p>
          <h2 id="faq-heading" className="max-w-2xl font-display text-2xl leading-snug text-white md:text-4xl">
            Straight answers, starting now
          </h2>
        </Reveal>

        <div className="mt-12 max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((f) => (
            <Reveal key={f.q}>
              <details className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-sm text-white transition-colors duration-200 hover:text-electron md:text-base [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="shrink-0 text-electron transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-neutral-400">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
