import { Container, SectionHeading } from '../components'
import { useLanguage } from '../i18n'

export function About() {
  const { t } = useLanguage()
  return (
    <section id="about" className="scroll-mt-18 py-20 sm:py-28" aria-labelledby="about-title">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate">
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <ul className="flex flex-col gap-4 lg:col-span-6 lg:pt-14">
          {t.about.points.map((pt, i) => (
            <li key={i} className="flex gap-5 rounded-lg bg-sand p-6">
              {/* node bullet echoing the logo */}
              <span
                aria-hidden="true"
                className="mt-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border-[3px] border-signal bg-navy"
              />
              <div>
                <h3 className="text-lg">{pt.title}</h3>
                <p className="mt-1 leading-relaxed text-slate">{pt.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
