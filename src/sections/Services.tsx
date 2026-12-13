import { Cloud, Code2, Cpu, Headset, Network, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container, SectionHeading } from '../components'
import type { ServiceIcon } from '../content/types'
import { useLanguage } from '../i18n'

const ICONS: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  cloud: Cloud,
  shield: ShieldCheck,
  network: Network,
  cpu: Cpu,
  headset: Headset,
}

export function Services() {
  const { t } = useLanguage()
  return (
    <section
      id="services"
      className="scroll-mt-18 bg-sand py-20 sm:py-28"
      aria-labelledby="services-title"
    >
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          intro={t.services.intro}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <li
                key={i}
                className="flex flex-col gap-5 rounded-lg border border-navy/5 bg-white p-7 transition-colors duration-200 hover:border-signal/60"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-navy text-signal">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{item.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
