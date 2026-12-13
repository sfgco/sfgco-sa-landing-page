import type { ElementType, ReactNode } from 'react'

interface Props {
  as?: ElementType
  className?: string
  children: ReactNode
}

/** Centered content column with responsive inline padding. */
export function Container({ as: Tag = 'div', className = '', children }: Props) {
  return <Tag className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</Tag>
}
