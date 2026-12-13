import { Divider } from './Divider'

interface Props {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
  align?: 'start' | 'center'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'start',
}: Props) {
  const dark = tone === 'dark'
  const center = align === 'center'
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`text-sm font-semibold tracking-wide ${dark ? 'text-signal' : 'text-deep'}`}>
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-3 text-3xl sm:text-4xl ${dark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {!center && <Divider tone={tone} className="mt-6 max-w-xs" />}
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-slate'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}
