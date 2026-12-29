/** Football pitch markings in the current text colour, faded out behind centred text. Decorative only. */
export function PitchLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1050 680" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={`pitch-lines ${className ?? ''}`}>
      <rect x="1" y="1" width="1048" height="678" />
      <path d="M525 1v678" />
      <circle cx="525" cy="340" r="91.5" />
      <path d="M1 138h165v404H1M1 248h55v184H1M166 267a91.5 91.5 0 0 1 0 146" />
      <path d="M1049 138H884v404h165M1049 248h-55v184h55M884 267a91.5 91.5 0 0 0 0 146" />
      <g fill="currentColor" stroke="none">
        <circle cx="525" cy="340" r="4" />
        <circle cx="110" cy="340" r="4" />
        <circle cx="940" cy="340" r="4" />
      </g>
    </svg>
  )
}
