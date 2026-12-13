import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router'
import { content } from '../content'
import { COMPANY, LANGS, dirFor } from '../lib/brand'
import type { Lang } from '../lib/brand'
import { LanguageContext } from './LanguageContext'
import type { LanguageValue } from './LanguageContext'

interface Props {
  lang: Lang
  children: React.ReactNode
}

function setMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

export function LanguageProvider({ lang, children }: Props) {
  const location = useLocation()
  const dir = dirFor(lang)
  const otherLang: Lang = lang === 'ar' ? 'en' : 'ar'
  const t = content[lang]

  // <html lang dir> — the font stacks and logical properties key off these.
  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = dir
  }, [lang, dir])

  // Per-language SEO: title, description, Open Graph, canonical, hreflang.
  useEffect(() => {
    const base = COMPANY.siteUrl.replace(/\/$/, '')
    const url = `${base}/${lang}`
    document.title = t.meta.title
    setMeta('meta[name="description"]', { name: 'description', content: t.meta.description })
    setMeta('meta[property="og:title"]', { property: 'og:title', content: t.meta.title })
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: t.meta.description,
    })
    setMeta('meta[property="og:url"]', { property: 'og:url', content: url })
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: t.meta.ogLocale })
    setMeta('meta[property="og:locale:alternate"]', {
      property: 'og:locale:alternate',
      content: content[otherLang].meta.ogLocale,
    })
    setMeta('link[rel="canonical"]', { rel: 'canonical', href: url })
    for (const l of LANGS) {
      setMeta(`link[rel="alternate"][hreflang="${l}"]`, {
        rel: 'alternate',
        hreflang: l,
        href: `${base}/${l}`,
      })
    }
    setMeta('link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: `${base}/ar`,
    })
  }, [lang, otherLang, t])

  const value = useMemo<LanguageValue>(() => {
    const rest = location.pathname.replace(/^\/(ar|en)(?=\/|$)/, '')
    return {
      lang,
      dir,
      otherLang,
      t,
      switchPath: `/${otherLang}${rest}${location.hash}`,
      path: (suffix = '') => `/${lang}${suffix}`,
    }
  }, [lang, dir, otherLang, t, location.pathname, location.hash])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
