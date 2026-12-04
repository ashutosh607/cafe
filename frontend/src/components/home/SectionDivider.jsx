/**
 * Subtle curved SVG divider + gentle gradient edge to smooth transitions
 * between dark (#171612) and cream (#F4EFE6 / #FAF7F2) Home sections.
 */
export default function SectionDivider({
  from = '#F4EFE6',
  to = '#171612',
  flip = false,
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,24 C360,56 1080,0 1440,32 L1440,56 L0,56 Z"
          fill={to}
        />
      </svg>
    </div>
  )
}
