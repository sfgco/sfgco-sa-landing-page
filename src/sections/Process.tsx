import { Container, SectionHeading } from '../components'
import { useLanguage } from '../i18n'

/** Four steps on a single circuit trace: input → output, echoing the logo. */
export function Process() {
  const { t } = useLanguage()
  const steps = t.process.steps

  return (
    <section
      id="process"
      className="scroll-mt-18 bg-navy py-20 text-white sm:py-28"
      aria-labelledby="process-title"
    >
      <Container>
        <SectionHeading
          id="process-title"
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          intro={t.process.intro}
          tone="dark"
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* the trace: vertical on mobile, horizontal on md+ */}
          <span
            aria-hidden="true"
            className="absolute start-[19px] top-0 bottom-0 w-0.5 bg-signal/60 md:start-0 md:end-0 md:top-[19px] md:bottom-auto md:h-0.5 md:w-auto"
          />
          {steps.map((step, i) => {
            const first = i === 0
            const last = i === steps.length - 1
            const endpoint = first || last
            return (
              <li key={i} className="relative flex gap-5 md:flex-col md:gap-6">
                <span
                  className={`tabular relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full font-latin text-sm font-bold ${
                    endpoint
                      ? 'border-[3px] border-signal bg-navy text-white'
                      : 'bg-signal text-navy'
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  {endpoint && (
                    <p className="text-xs font-semibold tracking-wide text-signal uppercase">
                      {first ? t.process.inputLabel : t.process.outputLabel}
                    </p>
                  )}
                  <h3 className="mt-1 text-xl text-white">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
