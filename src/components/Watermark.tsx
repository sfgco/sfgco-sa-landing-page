import { MARK, tracePath } from './logo/geometry'

interface Props {
  className?: string
}

/**
 * Large, faint "S" circuit-trace watermark (navy at ~5% opacity).
 * Brand rule: use it once, behind the hero.
 */
export function Watermark({ className = '' }: Props) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${MARK.box} ${MARK.box}`}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d={tracePath()}
        fill="none"
        stroke="currentColor"
        strokeWidth={MARK.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
