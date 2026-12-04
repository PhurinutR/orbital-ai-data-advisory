import Logo from '@/components/Logo'

const CTA =
  'mailto:hello@orbitaldataadvisory.com?subject=Free%2030-min%20AI%20assessment'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] uppercase tracking-[0.25em] text-electron">Contact</p>
            <h2 className="mt-3 font-display text-2xl leading-snug text-white md:text-4xl">
              Ask us the question
              <br />
              you’ve been sitting on
            </h2>
            <a
              href={CTA}
              className="mt-6 inline-flex max-w-full items-center gap-3 break-all border border-electron px-5 py-3.5 font-display text-[12px] text-electron transition-colors duration-200 hover:bg-electron hover:text-black md:px-6 md:text-sm"
            >
              hello@orbitaldataadvisory.com <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-[12px] text-neutral-500">
            <Logo size={30} />
            <div>
              <p className="font-display text-[13px] text-white">Orbital AI &amp; Data Advisory</p>
              <p>Independent · Vendor-neutral · NDA-first</p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-[11.5px] leading-relaxed text-neutral-600">
          <p>
            Orbital AI &amp; Data Advisory provides independent technology
            advisory services only. We do not provide investment, legal, audit,
            or accounting advice, and we do not sell or resell software.
            Engagements are covered by mutual NDA.
          </p>
          <p className="mt-3">© 2026 Orbital AI &amp; Data Advisory. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
