import { LayoutDashboard, ShoppingCart, Boxes, ReceiptText, ChartNoAxesCombined, Settings } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menus = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/pos', label: 'Kasir', icon: ShoppingCart },
  { to: '/products', label: 'Produk', icon: Boxes },
  { to: '/transactions', label: 'Transaksi', icon: ReceiptText },
  { to: '/reports', label: 'Laporan', icon: ChartNoAxesCombined },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
]

export const Sidebar = ({ collapsed }: { collapsed: boolean }) => (
  <aside className={`h-screen border-r border-border bg-surface px-3 py-4 transition-all ${collapsed ? 'w-20' : 'w-64'}`}>
    <h1 className='mb-6 px-2 font-heading text-2xl text-primary'>{collapsed ? 'CC' : 'Cursor Cashier'}</h1>
    <nav className='space-y-2'>
      {menus.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
              isActive ? 'bg-primary text-white' : 'text-text-muted hover:bg-surface-2 hover:text-text'
            }`
          }
        >
          <Icon size={18} />
          {!collapsed && <span>{label}</span>}
        </NavLink>
      ))}
    </nav>
  </aside>
)
