import { clsx } from 'clsx'
import type { PropsWithChildren } from 'react'

export const Badge = ({ children, tone = 'default' }: PropsWithChildren<{ tone?: 'default' | 'danger' | 'success' }>) => (
  <span
    className={clsx(
      'rounded-full px-2.5 py-1 text-xs font-semibold',
      tone === 'default' && 'bg-surface-2 text-text-muted',
      tone === 'danger' && 'bg-danger/10 text-danger',
      tone === 'success' && 'bg-success/10 text-success',
    )}
  >
    {children}
  </span>
)
