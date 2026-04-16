import type { PropsWithChildren } from 'react'

export const Modal = ({ children, open }: PropsWithChildren<{ open: boolean }>) => {
  if (!open) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4'>
      <div className='w-full max-w-lg rounded-2xl border border-border bg-surface p-5 shadow-soft'>{children}</div>
    </div>
  )
}
