import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { fallbackLanguage, getInitialLanguage } from './languages.ts'
import { enUS } from './locales/en-US.ts'
import { esAR } from './locales/es-AR.ts'
import { ptBR } from './locales/pt-BR.ts'

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
})

i18n.use(initReactI18next).init({
  resources: {
    'en-US': { translation: enUS },
    'es-AR': { translation: esAR },
    'pt-BR': { translation: ptBR },
  },
  lng: getInitialLanguage(),
  fallbackLng: fallbackLanguage,
  // React already escapes rendered values.
  interpolation: { escapeValue: false },
})
