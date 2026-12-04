export default function Logo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Orbital logo: a quantum orbital box holding one spin-up and one spin-down electron"
      className={className}
    >
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#050505" />
      <rect x="4.5" y="4.5" width="55" height="55" rx="13.5" fill="none" stroke="#3a3a3a" />
      {/* spin-up electron */}
      <g stroke="#f5f5f5" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="24" y1="44" x2="24" y2="22" />
        <polyline points="16,29 24,19 32,29" />
      </g>
      {/* spin-down electron */}
      <g stroke="#6ee7ff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="40" y1="20" x2="40" y2="42" />
        <polyline points="32,35 40,45 48,35" />
      </g>
    </svg>
  )
}
