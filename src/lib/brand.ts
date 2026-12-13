/** Company facts shared by both languages. Edit here, not in components. */
export const COMPANY = {
  nameEn: 'SFGCO TECH',
  descriptorEn: 'Technology Company',
  nameAr: 'شركة إس إف جي سي أو تيك',
  shortNameAr: 'إس إف جي سي أو تيك',
  taglineAr: 'حلول تقنية',
  brandLineEn: 'We build dependable technology for businesses across the Kingdom.',
  phoneDisplay: '+966 55 593 0749',
  phoneE164: '+966555930749',
  whatsappUrl: 'https://wa.me/966555930749',
  addressEn: 'Al Sahil, Hajr District, Dhahran, Saudi Arabia',
  addressAr: 'الساحل، حي هجر، الظهران، المملكة العربية السعودية',
  crNumber: '7054825109',
  vatNumber: '314911944700003',
  /** TODO: set the production origin before deploying (used for canonical + og:url). */
  siteUrl: 'https://sfgco.sa',
} as const

export const LANGS = ['ar', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'ar'

export function isLang(value: string | undefined): value is Lang {
  return value === 'ar' || value === 'en'
}

export function dirFor(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr'
}
