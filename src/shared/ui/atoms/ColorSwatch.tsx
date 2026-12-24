import type { ComponentProps } from 'react'
import './ColorSwatch.css'

type Props = Omit<ComponentProps<'button'>, 'color' | 'type'> & {
  color: string
  // Also the tooltip, since a color alone doesn't tell every user what it is.
  label: string
}

export function ColorSwatch({ color, label, style, ...props }: Props) {
  return (
    <button
      type="button"
      className="color-swatch"
      aria-label={label}
      title={label}
      style={{ ...style, backgroundColor: color }}
      {...props}
    />
  )
}
