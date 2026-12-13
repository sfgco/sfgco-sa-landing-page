import { useContext } from 'react'
import { LanguageContext } from './LanguageContext'
import type { LanguageValue } from './LanguageContext'

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return value
}
