import type { LogoTone, LogoVariant } from './geometry'
import { MARK, MARK_PALETTE, NODES, tracePath } from './geometry'

interface MarkProps {
  tone: LogoTone
  size: number
  className?: string
}

/** The circuit-trace "S" mark. Below 32px the nodes are dropped and the trace thickens. */
export function LogoMark({ tone, size, className }: MarkProps) {
  const p = MARK_PALETTE[tone]
  const compact = size < MARK.compactBelowPx
  const b = MARK.box
  return (
    <svg
      viewBox={`0 0 ${b} ${b}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width={b} height={b} rx={MARK.cornerRadius} fill={p.square} />
      <path
        d={tracePath()}
        fill="none"
        stroke={p.trace}
        strokeWidth={compact ? MARK.strokeCompact : MARK.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!compact &&
        Object.values(NODES).map((n) => (
          <g key={`${n.cx}-${n.cy}`}>
            <circle cx={n.cx} cy={n.cy} r={MARK.nodeOuter} fill={p.nodeRing} />
            <circle cx={n.cx} cy={n.cy} r={MARK.nodeInner} fill={p.nodeCenter} />
          </g>
        ))}
    </svg>
  )
}

export interface LogoProps {
  variant?: LogoVariant
  tone?: LogoTone
  /** Height of the mark in px. Horizontal lockups scale the wordmark from it. */
  size?: number
  /** Show the "TECHNOLOGY COMPANY" subline (horizontal / stacked only). */
  subline?: boolean
  /** Show the Arabic name line (horizontal / stacked only). */
  arabic?: boolean
  /** Accessible name for the whole lockup. */
  label?: string
  className?: string
}

const WORD_COLORS: Record<LogoTone, { sfgco: string; tech: string; sub: string }> = {
  default: { sfgco: 'text-navy', tech: 'text-deep', sub: 'text-slate' },
  reversed: { sfgco: 'text-white', tech: 'text-signal', sub: 'text-white/75' },
  mono: { sfgco: 'text-black', tech: 'text-black', sub: 'text-black' },
}

/**
 * Brand logo. One inline-SVG mark plus a Space Grotesk wordmark.
 * Clear space (¼ of the mark width on every side) is applied as padding.
 */
export function Logo({
  variant = 'horizontal',
  tone = 'default',
  size = 40,
  subline = false,
  arabic = false,
  label = 'SFGCO TECH',
  className = '',
}: LogoProps) {
  const clear = Math.round(size / 4)
  const c = WORD_COLORS[tone]

  if (variant === 'mark') {
    return (
      <span
        role="img"
        aria-label={label}
        className={`inline-flex ${className}`}
        style={{ padding: clear }}
      >
        <LogoMark tone={tone} size={size} />
      </span>
    )
  }

  const stacked = variant === 'stacked'
  const wordSize = stacked ? size * 0.5 : size * 0.56
  const lineCount = 1 + (subline ? 1 : 0) + (arabic ? 1 : 0)

  return (
    <span
      role="img"
      aria-label={label}
      dir="ltr"
      className={`inline-flex ${stacked ? 'flex-col items-center text-center' : 'flex-row items-center'} ${className}`}
      style={{ padding: clear, gap: stacked ? clear : Math.round(size * 0.3) }}
    >
      <LogoMark tone={tone} size={size} />
      <span
        className={`flex flex-col font-latin ${stacked ? 'items-center' : 'items-start'}`}
        style={{ lineHeight: 1, gap: Math.max(2, Math.round(size * 0.08)) }}
      >
        <span
          className="font-bold tracking-tight whitespace-nowrap"
          style={{ fontSize: lineCount > 1 ? wordSize : wordSize * 1.05 }}
        >
          <span className={c.sfgco}>SFGCO</span> <span className={c.tech}>TECH</span>
        </span>
        {subline && (
          <span
            className={`font-medium tracking-[0.22em] whitespace-nowrap uppercase ${c.sub}`}
            style={{ fontSize: Math.max(7, wordSize * 0.36) }}
          >
            Technology Company
          </span>
        )}
        {arabic && (
          <span
            lang="ar"
            dir="rtl"
            className={`font-sans font-medium whitespace-nowrap ${c.sub}`}
            style={{
              fontSize: Math.max(8, wordSize * 0.44),
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
            }}
          >
            إس إف جي سي أو تيك
          </span>
        )}
      </span>
    </span>
  )
}
