import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary' | 'onDark' | 'ghostOnDark'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-200 ease-brand disabled:opacity-60 disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-deep',
  secondary: 'border border-navy/25 text-navy hover:border-deep hover:text-deep bg-transparent',
  onDark: 'bg-signal text-navy hover:bg-white',
  ghostOnDark: 'border border-white/30 text-white hover:border-signal hover:text-signal',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

interface StyleProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type ButtonProps = StyleProps & ComponentPropsWithoutRef<'button'> & { to?: never; href?: never }
type LinkProps = StyleProps & { to: string; href?: never } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    'to'
  >
type AnchorProps = StyleProps & { href: string; to?: never } & ComponentPropsWithoutRef<'a'>

export type Props = ButtonProps | LinkProps | AnchorProps

function classes({ variant = 'primary', size = 'md', className = '' }: StyleProps) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`
}

/** Strip the styling props so only native attributes are spread onto the element. */
function nativeProps<T extends StyleProps>(props: T): Omit<T, keyof StyleProps | 'to' | 'href'> {
  const rest: Record<string, unknown> = { ...(props as Record<string, unknown>) }
  for (const k of ['variant', 'size', 'className', 'children', 'to', 'href']) delete rest[k]
  return rest as Omit<T, keyof StyleProps | 'to' | 'href'>
}

/** Renders a <Link> (to), an <a> (href) or a <button>, with shared brand styling. */
export function Button(props: Props) {
  const cls = classes(props)

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} {...nativeProps(props)}>
        {props.children}
      </Link>
    )
  }
  if (props.href !== undefined) {
    return (
      <a href={props.href} className={cls} {...nativeProps(props)}>
        {props.children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...nativeProps(props)}>
      {props.children}
    </button>
  )
}
