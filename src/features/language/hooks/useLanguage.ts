import { useTranslation } from 'react-i18next'
import { saveLanguage } from '../../../shared/i18n/languages.ts'
import type { LanguageCode } from '../../../shared/i18n/languages.ts'

export function useLanguage() {
  const { i18n } = useTranslation()

  function changeLanguage(code: LanguageCode) {
    saveLanguage(code)
    i18n.changeLanguage(code)
  }

  return { language: i18n.language, changeLanguage }
}
