# Internationalization

Translations use `react-i18next`. The setup is in `src/shared/i18n/`.

## Languages

`pt-BR`, `en-US` and `es-AR`.

The app uses the saved choice first, then the browser languages, then `en-US`. Browser languages match on the first part of the tag, so `es-ES` gets `es-AR`. The choice is saved in `localStorage` under `world-pin:language`.

## Adding text

1. Add the key to `locales/en-US.ts`, which defines the `Translation` type.
2. Add the same key to `locales/pt-BR.ts` and `locales/es-AR.ts`.
3. Use it with `t('section.key')`.

The build fails if a language is missing a key or code uses a key that doesn't exist.

Don't hardcode user-facing text, including `aria-label` and `alt`. The "World Pin" name and language names are not translated. Format dates and numbers for the active language.
