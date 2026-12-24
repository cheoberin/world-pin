import type { ComponentProps } from 'react'
import './Input.css'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  const classes = ['input', className]

  return <input className={classes.filter(Boolean).join(' ')} {...props} />
}
