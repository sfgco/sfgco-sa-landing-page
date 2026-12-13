import { createContext } from 'react'
import type { SiteContent } from '../content'
import type { Lang } from '../lib/brand'

export interface LanguageValue {
  lang: Lang
  dir: 'rtl' | 'ltr'
  otherLang: Lang
  t: SiteContent
  /** Path of the current page in the other language */
  switchPath: string
  /** Prefix a hash/anchor or sub-path with the current language */
  path: (suffix?: string) => string
}

export const LanguageContext = createContext<LanguageValue | null>(null)
