interface Props {
  /** `light` sits on white/sand, `dark` on navy */
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * Brand divider: a thin navy rule with a short Signal Teal segment at its start.
 * Flex direction follows the writing direction, so the teal segment is on the
 * right in RTL and on the left in LTR.
 */
export function Divider({ tone = 'light', className = '' }: Props) {
  const rule = tone === 'light' ? 'bg-navy/20' : 'bg-white/20'
  return (
    <div aria-hidden="true" className={`flex items-center ${className}`}>
      <span className="h-0.5 w-12 shrink-0 rounded-full bg-signal" />
      <span className={`h-px flex-1 ${rule}`} />
    </div>
  )
}
