import type { ComponentProps } from 'react'
import './Button.css'

type Props = ComponentProps<'button'> & {
  variant?: 'default' | 'danger'
}

export function Button({
  variant = 'default',
  type = 'button',
  className,
  ...props
}: Props) {
  const classes = ['button', `button-${variant}`, className]

  return (
    <button type={type} className={classes.filter(Boolean).join(' ')} {...props} />
  )
}
