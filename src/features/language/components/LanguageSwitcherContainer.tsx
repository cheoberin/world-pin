import { useTranslation } from 'react-i18next'
import { languages } from '../../../shared/i18n/languages.ts'
import { useLanguage } from '../hooks/useLanguage.ts'
import { LanguageSwitcher } from './LanguageSwitcher.tsx'

export function LanguageSwitcherContainer() {
  const { t } = useTranslation()
  const { language, changeLanguage } = useLanguage()

  return (
    <LanguageSwitcher
      label={t('language.label')}
      value={language}
      options={languages}
      onChange={changeLanguage}
    />
  )
}
