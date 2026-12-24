export const languages = [
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'en-US', name: 'English (US)' },
  { code: 'es-AR', name: 'Español (Argentina)' },
] as const

export type LanguageCode = (typeof languages)[number]['code']

export const fallbackLanguage: LanguageCode = 'en-US'

const storageKey = 'world-pin:language'

// Matches on the primary subtag, so a browser set to "es-ES" gets "es-AR".
function findLanguage(tag: string) {
  const primary = tag.split('-')[0].toLowerCase()
  return languages.find(({ code }) => code.startsWith(`${primary}-`))?.code
}

export function getInitialLanguage(): LanguageCode {
  const saved = localStorage.getItem(storageKey)
  const preferred = saved ? [saved, ...navigator.languages] : navigator.languages
  return preferred.map(findLanguage).find(Boolean) ?? fallbackLanguage
}

export function saveLanguage(code: LanguageCode) {
  localStorage.setItem(storageKey, code)
}
