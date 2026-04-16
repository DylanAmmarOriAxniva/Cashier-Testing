import { LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { Button } from '../ui/Button'

export const Header = ({
  userName,
  collapsed,
  onToggle,
}: {
  userName: string
  collapsed: boolean
  onToggle: () => void
}) => {
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <header className='flex items-center justify-between border-b border-border bg-surface/80 px-6 py-3 backdrop-blur'>
      <div className='flex items-center gap-3'>
        <button className='rounded-lg p-2 hover:bg-surface-2' onClick={onToggle}>
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
        <div>
          <p className='font-heading text-xl text-text'>Toko Harmoni</p>
          <p className='text-xs text-text-muted'>Sistem Point of Sale</p>
        </div>
      </div>
      <div className='flex items-center gap-3 text-sm'>
        <span className='text-text-muted'>{userName}</span>
        <Button variant='ghost' onClick={handleLogout} className='inline-flex items-center gap-2'>
          <LogOut size={16} /> Logout
        </Button>
      </div>
    </header>
  )
}
