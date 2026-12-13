/**
 * Logo geometry — the single place to fine-tune the mark against the official logo.
 * All values are in a 100 × 100 viewBox.
 */
export const MARK = {
  /** viewBox size */
  box: 100,
  /** rounded-square corner radius ≈ 22% of width */
  cornerRadius: 22,
  /** circuit-trace stroke width */
  stroke: 9,
  /** thicker trace used below `compactBelowPx` where the nodes are dropped */
  strokeCompact: 12,
  /** radius of the quarter-arcs that turn the trace */
  bend: 11,
  /** outer radius of the node ring */
  nodeOuter: 7.5,
  /** inner (centre) radius of the node ring */
  nodeInner: 3.5,
  /** trace extents inside the box */
  left: 28,
  right: 72,
  top: 28,
  middle: 50,
  bottom: 72,
  /** below this rendered size (px) drop the nodes and thicken the trace */
  compactBelowPx: 32,
  /** minimum sizes from the brand rules */
  minMarkPx: 24,
  minHorizontalPx: 120,
} as const

export const BRAND_COLORS = {
  navy: '#0B1F3A',
  signal: '#0FA3B1',
  deep: '#0A6E78',
  sand: '#F3F0E8',
  slate: '#5B6573',
  white: '#FFFFFF',
  black: '#000000',
} as const

export type LogoTone = 'default' | 'reversed' | 'mono'
export type LogoVariant = 'horizontal' | 'stacked' | 'mark'

export interface MarkPalette {
  square: string
  trace: string
  nodeRing: string
  nodeCenter: string
}

export const MARK_PALETTE: Record<LogoTone, MarkPalette> = {
  default: {
    square: BRAND_COLORS.navy,
    trace: BRAND_COLORS.signal,
    nodeRing: BRAND_COLORS.white,
    nodeCenter: BRAND_COLORS.navy,
  },
  reversed: {
    square: BRAND_COLORS.white,
    trace: BRAND_COLORS.signal,
    nodeRing: BRAND_COLORS.navy,
    nodeCenter: BRAND_COLORS.white,
  },
  mono: {
    square: BRAND_COLORS.black,
    trace: BRAND_COLORS.white,
    nodeRing: BRAND_COLORS.white,
    nodeCenter: BRAND_COLORS.black,
  },
}

/**
 * The "S" circuit trace: start at a node top-right, run left along the top,
 * curve down the left side to the middle, run right across the middle,
 * curve down the right side, run left along the bottom to a node bottom-left.
 * Meaning: input → output.
 */
export function tracePath(): string {
  const { left, right, top, middle, bottom, bend: r } = MARK
  return [
    `M${right} ${top}`,
    `H${left + r}`,
    `A${r} ${r} 0 0 0 ${left} ${top + r}`,
    `A${r} ${r} 0 0 0 ${left + r} ${middle}`,
    `H${right - r}`,
    `A${r} ${r} 0 0 1 ${right} ${middle + r}`,
    `A${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `H${left}`,
  ].join(' ')
}

export const NODES = {
  input: { cx: MARK.right, cy: MARK.top },
  output: { cx: MARK.left, cy: MARK.bottom },
} as const

/** Build the mark as a standalone SVG string (used by scripts/generate-icons.mjs). */
export function markSvg(tone: LogoTone = 'default', compact = false): string {
  const p = MARK_PALETTE[tone]
  const b = MARK.box
  const sw = compact ? MARK.strokeCompact : MARK.stroke
  const nodes = compact
    ? ''
    : Object.values(NODES)
        .map(
          (n) =>
            `<circle cx="${n.cx}" cy="${n.cy}" r="${MARK.nodeOuter}" fill="${p.nodeRing}"/>` +
            `<circle cx="${n.cx}" cy="${n.cy}" r="${MARK.nodeInner}" fill="${p.nodeCenter}"/>`,
        )
        .join('')
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${b}">` +
    `<rect width="${b}" height="${b}" rx="${MARK.cornerRadius}" fill="${p.square}"/>` +
    `<path d="${tracePath()}" fill="none" stroke="${p.trace}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>` +
    nodes +
    `</svg>`
  )
}
