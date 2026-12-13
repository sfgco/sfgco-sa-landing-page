import { useLanguage } from '../i18n'

export function SkipLink() {
  const { t } = useLanguage()
  return (
    <a
      href="#main"
      className="sr-only rounded-md bg-signal px-4 py-2 font-medium text-navy focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
    >
      {t.nav.skipToContent}
    </a>
  )
}
