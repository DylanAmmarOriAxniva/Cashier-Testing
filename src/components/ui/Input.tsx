import type { InputHTMLAttributes } from 'react'
import { clsx } from 'clsx'

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={clsx(
      'w-full rounded-xl border border-border bg-white px-3 py-2 text-sm text-text outline-none transition',
      'focus:border-primary focus:ring-2 focus:ring-primary/20',
      className,
    )}
    {...props}
  />
)
