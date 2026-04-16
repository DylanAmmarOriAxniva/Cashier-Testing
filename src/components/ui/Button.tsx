import type { ButtonHTMLAttributes } from 'react'
import { clsx } from 'clsx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export const Button = ({ className, variant = 'primary', ...props }: Props) => (
  <button
    className={clsx(
      'rounded-xl px-4 py-2 text-sm font-semibold transition-all',
      variant === 'primary' && 'bg-primary text-white hover:brightness-95',
      variant === 'secondary' && 'bg-secondary text-white hover:brightness-95',
      variant === 'ghost' && 'bg-surface-2 text-text hover:bg-primary-light/30',
      className,
    )}
    {...props}
  />
)
