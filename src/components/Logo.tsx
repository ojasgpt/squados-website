/** The S is drawn as a pass with the ball at its end. Same mark as the app; change both together. */
export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="15" fill="#2c55c4" />
        <path
          d="M31.5 15H27.5a8.5 8.5 0 0 0 0 17h9a8.5 8.5 0 0 1 0 17H19"
          fill="none"
          stroke="#fff"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="44" cy="15" r="5" fill="#fff" />
      </svg>
      <span className="text-[1.0625rem] font-semibold tracking-tight">SquadOS</span>
    </span>
  )
}
