import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'

export const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const { user } = useAuth()

  return (
    <div className='flex min-h-screen bg-bg'>
      <div className='hidden md:block'>
        <Sidebar collapsed={collapsed} />
      </div>
      <div className='flex flex-1 flex-col'>
        <Header
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
          userName={user?.email ?? 'Kasir'}
        />
        <main className='flex-1 p-6'>
          <div className='page-fade'>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
