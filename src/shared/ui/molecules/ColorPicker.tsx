import { useState } from 'react'
import { ColorSwatch } from '../atoms/ColorSwatch.tsx'
import './ColorPicker.css'

type Props = {
  label: string
  value: string
  options: readonly { value: string; name: string }[]
  onChange: (value: string) => void
}

// A swatch with the current color that opens the other choices. Meant to sit in
// a wrapping flex row, where the choices take the line below.
export function ColorPicker({ label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const current = options.find((option) => option.value === value)

  return (
    <div className="color-picker">
      <ColorSwatch
        color={value}
        label={current ? `${label}: ${current.name}` : label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="color-picker-options" role="group" aria-label={label}>
          {options.map((option) => (
            <ColorSwatch
              key={option.value}
              color={option.value}
              label={option.name}
              aria-pressed={option.value === value}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
