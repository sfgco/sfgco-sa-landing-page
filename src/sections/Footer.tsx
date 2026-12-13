import { Container, Divider, Logo } from '../components'
import { useLanguage } from '../i18n'
import { COMPANY } from '../lib/brand'

/** "C.R. No. · السجل التجاري" style labels, current language first. */
function Bi({ en, ar }: { en: string; ar: string }) {
  const { lang } = useLanguage()
  const first = lang === 'ar' ? ar : en
  const second = lang === 'ar' ? en : ar
  return (
    <span className="text-white/75">
      <span>{first}</span>
      <span aria-hidden="true"> · </span>
      <span lang={lang === 'ar' ? 'en' : 'ar'} dir={lang === 'ar' ? 'ltr' : 'rtl'}>
        {second}
      </span>
    </span>
  )
}

export function Footer() {
  const { t, lang, path } = useLanguage()
  const year = new Date().getFullYear()
  const links = [
    { href: path('#services'), label: t.nav.services },
    { href: path('#about'), label: t.nav.about },
    { href: path('#process'), label: t.nav.process },
    { href: path('#contact'), label: t.nav.contact },
  ]

  return (
    <footer className="border-b-4 border-signal bg-navy text-white">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo
              variant="horizontal"
              tone="reversed"
              size={40}
              subline
              arabic
              className="-ms-2.5"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-white/75">{t.hero.brandLine}</p>
          </div>

          <nav aria-label={t.footer.navTitle} className="lg:col-span-2">
            <h2 className="text-sm font-semibold tracking-wide text-signal">{t.footer.navTitle}</h2>
            <ul className="mt-4 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-sm text-white/90 transition-colors hover:text-signal"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h2 className="text-sm font-semibold tracking-wide text-signal">
              {t.footer.registryTitle}
            </h2>
            <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm">
                  <Bi en="C.R. No." ar="السجل التجاري" />
                </dt>
                <dd className="tabular mt-1 font-latin text-lg font-medium">
                  <span dir="ltr">{COMPANY.crNumber}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm">
                  <Bi en="VAT No." ar="الرقم الضريبي" />
                </dt>
                <dd className="tabular mt-1 font-latin text-lg font-medium">
                  <span dir="ltr">{COMPANY.vatNumber}</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm">
                  <Bi en="Phone" ar="الهاتف" />
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${COMPANY.phoneE164}`}
                    dir="ltr"
                    className="tabular font-latin text-lg font-medium hover:text-signal"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm">
                  <Bi en="Address" ar="العنوان" />
                </dt>
                <dd className="mt-1 space-y-1 text-white/90">
                  <p>{lang === 'ar' ? COMPANY.addressAr : COMPANY.addressEn}</p>
                  <p
                    lang={lang === 'ar' ? 'en' : 'ar'}
                    dir={lang === 'ar' ? 'ltr' : 'rtl'}
                    className="text-start text-sm text-white/75"
                  >
                    {lang === 'ar' ? COMPANY.addressEn : COMPANY.addressAr}
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <Divider tone="dark" className="mt-14" />
        <p className="mt-6 text-sm text-white/75">
          <span className="tabular font-latin" dir="ltr">
            © {year}
          </span>{' '}
          {lang === 'ar' ? COMPANY.nameAr : `${COMPANY.nameEn} — ${COMPANY.descriptorEn}`}.{' '}
          {t.footer.rights}
        </p>
      </Container>
    </footer>
  )
}
