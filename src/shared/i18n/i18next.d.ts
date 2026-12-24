import 'i18next'
import type { Translation } from './locales/en-US.ts'

// Makes t() reject keys that don't exist.
declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Translation }
  }
}
