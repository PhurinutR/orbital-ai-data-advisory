import Logo from '@/components/Logo'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#scorecard', label: 'Scorecard' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

const CTA =
  'mailto:hello@orbitaldataadvisory.com?subject=Free%2030-min%20AI%20assessment'

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6" aria-label="Main">
        <a href="#top" className="flex items-center gap-3">
          <Logo size={38} />
          <span className="font-display text-base tracking-tight text-white md:text-lg">
            Orbital<span className="text-electron">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-neutral-400 transition-colors duration-200 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href={CTA}
            className="border border-white/25 px-3.5 py-1.5 text-[13px] text-white transition-colors duration-200 hover:border-electron hover:text-electron"
          >
            Book a call
          </a>
        </div>

        {/* Mobile menu — pure <details>, keyboard-operable, no dead JS */}
        <details className="group relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center text-white [&::-webkit-details-marker]:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6">
              <line x1="3" y1="7" x2="19" y2="7" />
              <line x1="3" y1="11" x2="19" y2="11" />
              <line x1="3" y1="15" x2="19" y2="15" />
            </svg>
          </summary>
          <div className="absolute right-0 top-12 w-52 border border-white/15 bg-[#0a0a0a] p-2 shadow-xl">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block px-3 py-2.5 text-sm text-neutral-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href={CTA}
              className="mt-1 block border border-white/25 px-3 py-2.5 text-center text-sm text-white transition-colors duration-200 hover:border-electron hover:text-electron"
            >
              Book a call
            </a>
          </div>
        </details>
      </nav>
    </header>
  )
}
