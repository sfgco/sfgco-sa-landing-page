import { Languages } from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../i18n'

interface Props {
  className?: string
  onNavigate?: () => void
}

/** Links to the same page in the other language. */
export function LanguageSwitch({ className = '', onNavigate }: Props) {
  const { t, otherLang, switchPath } = useLanguage()
  return (
    <Link
      to={switchPath}
      lang={otherLang}
      hrefLang={otherLang}
      onClick={onNavigate}
      className={`inline-flex h-10 items-center gap-2 rounded-md border border-navy/20 px-3 text-sm font-medium text-navy transition-colors hover:border-deep hover:text-deep ${className}`}
    >
      <Languages className="size-4" aria-hidden="true" />
      <span>{t.nav.switchTo}</span>
    </Link>
  )
}
