import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { LanguageProvider } from './i18n'
import { DEFAULT_LANG, isLang } from './lib/brand'
import type { Lang } from './lib/brand'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

/** Reads the language from the first path segment, falling back to the default. */
function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/')[1]
  return isLang(seg) ? seg : DEFAULT_LANG
}

function LangHome() {
  const { lang } = useParams()
  if (!isLang(lang)) return <NotFoundRoute />
  return (
    <LanguageProvider lang={lang}>
      <Home />
    </LanguageProvider>
  )
}

function NotFoundRoute() {
  const { pathname } = useLocation()
  return (
    <LanguageProvider lang={langFromPath(pathname)}>
      <NotFound />
    </LanguageProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${DEFAULT_LANG}`} replace />} />
        <Route path="/:lang" element={<LangHome />} />
        <Route path="*" element={<NotFoundRoute />} />
      </Routes>
    </BrowserRouter>
  )
}
