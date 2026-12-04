import Reveal from '@/components/Reveal'

const CTA =
  'mailto:hello@orbitaldataadvisory.com?subject=Service%20enquiry&body=Hi%20Orbital%2C%0A%0AI%27d%20like%20to%20ask%20about%3A%20'

const SERVICES = [
  {
    id: 'S1',
    name: 'AI Readiness Assessment',
    terms: 'Fixed scope · one week',
    body: 'A written report on where AI pays off in your operation, where it doesn\u2019t, and what to do first. You can hand it to any vendor — or to us — and it stays useful either way.',
    deliverable: 'Deliverable: assessment report + 1-hour walkthrough',
  },
  {
    id: 'S2',
    name: 'AI Strategy Q&A Retainer',
    terms: 'Monthly · cancel anytime',
    body: 'Your on-demand AI brain. Scheduled calls plus async answers from senior AI architects — "is this claim true?", "build or buy?", "what should this cost?" — answered in plain language.',
    deliverable: 'Deliverable: monthly Q&A hours + written summaries',
  },
  {
    id: 'S3',
    name: 'Vendor & Tool Evaluation',
    terms: 'Per decision · fixed fee',
    body: 'Being pitched? We score the vendor\u2019s claims against your actual requirements and tell you what the demo didn\u2019t show. We have nothing to sell you — that\u2019s the point.',
    deliverable: 'Deliverable: independent scorecard + recommendation',
  },
  {
    id: 'S4',
    name: 'AI Roadmap',
    terms: '2–3 weeks · fixed fee',
    body: 'A prioritized 6–12 month plan: which use cases first, realistic cost ranges, success metrics, and what data groundwork must happen before anything else.',
    deliverable: 'Deliverable: roadmap document + executive summary',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-t border-white/10" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <Reveal>
          <p className="mb-3 text-[12px] uppercase tracking-[0.25em] text-electron">Services</p>
          <h2 id="services-heading" className="max-w-2xl font-display text-2xl leading-snug text-white md:text-4xl">
            Four ways to get a straight answer
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] text-neutral-400">
            Every engagement is fixed-scope and ends with a written deliverable
            you own. No hourly meter running in the background.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Reveal key={s.id} className="bg-[#050505]">
              <article className="flex h-full flex-col p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-sm text-electron">{s.id}</span>
                  <span className="text-[12px] text-neutral-500">{s.terms}</span>
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug text-white">{s.name}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-neutral-400">{s.body}</p>
                <p className="mt-5 border-t border-white/10 pt-4 text-[12px] text-neutral-500">{s.deliverable}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <a
            href={CTA}
            className="inline-flex items-center gap-3 border border-white/30 px-6 py-3.5 font-display text-sm text-white transition-colors duration-200 hover:border-electron hover:text-electron"
          >
            Ask which one fits <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
