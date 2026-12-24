import type { ComponentProps } from 'react'
import './Select.css'

export function Select({ className, ...props }: ComponentProps<'select'>) {
  const classes = ['select', className]

  return <select className={classes.filter(Boolean).join(' ')} {...props} />
}
