import type { PropsWithChildren } from 'react'
import { clsx } from 'clsx'

export const Card = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <div className={clsx('rounded-2xl border border-border bg-surface p-5 shadow-sm', className)}>{children}</div>
)
