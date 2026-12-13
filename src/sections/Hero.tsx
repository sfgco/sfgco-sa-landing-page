import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button, Container, Divider, Watermark } from '../components'
import { useLanguage } from '../i18n'
import { COMPANY } from '../lib/brand'

export function Hero() {
  const { t, dir, path, lang } = useLanguage()
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight

  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* Brand watermark: one large faint "S" trace behind the hero */}
      <Watermark className="absolute -end-24 -top-24 w-[min(80vw,720px)] text-navy opacity-[0.05] sm:-end-32 sm:-top-32" />

      <Container className="relative py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-deep">
            {t.hero.eyebrow}
            {lang === 'ar' && (
              <span className="ms-3 font-latin text-xs tracking-[0.2em] text-slate uppercase">
                {COMPANY.descriptorEn}
              </span>
            )}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.1] text-navy sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>
          <Divider className="mt-8 max-w-sm" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate sm:text-xl">
            {t.hero.brandLine}
          </p>
          {lang === 'ar' && (
            <p
              lang="en"
              dir="ltr"
              className="mt-3 max-w-2xl text-start text-base leading-relaxed text-slate"
            >
              {COMPANY.brandLineEn}
            </p>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={path('#contact')} size="lg" variant="primary">
              {t.hero.primaryCta}
              <Arrow className="size-4" aria-hidden="true" />
            </Button>
            <Button href={path('#services')} size="lg" variant="secondary">
              {t.hero.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
