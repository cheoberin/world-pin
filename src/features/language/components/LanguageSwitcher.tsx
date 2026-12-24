import type { LanguageCode } from '../../../shared/i18n/languages.ts'

type Props = {
  label: string
  value: string
  options: readonly { code: LanguageCode; name: string }[]
  onChange: (code: LanguageCode) => void
}

export function LanguageSwitcher({ label, value, options, onChange }: Props) {
  return (
    <select
      className="language-switcher"
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value as LanguageCode)}
    >
      {options.map(({ code, name }) => (
        <option key={code} value={code} lang={code}>
          {name}
        </option>
      ))}
    </select>
  )
}
