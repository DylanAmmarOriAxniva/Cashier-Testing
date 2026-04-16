import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { POS } from './pages/POS'
import { Products } from './pages/Products'
import { Transactions } from './pages/Transactions'
import { Reports } from './pages/Reports'
import { Settings } from './pages/Settings'
import { MainLayout } from './components/layout/MainLayout'
import { useAuth } from './hooks/useAuth'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className='flex min-h-screen items-center justify-center text-text-muted'>Memuat aplikasi...</div>
  }

  if (!user) {
    return <Navigate to='/login' replace />
  }

  return children
}

const GuestRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className='flex min-h-screen items-center justify-center text-text-muted'>Memuat aplikasi...</div>
  }

  if (user) {
    return <Navigate to='/' replace />
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position='top-right' toastOptions={{ style: { borderRadius: '12px' } }} />
      <Routes>
        <Route
          path='/login'
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path='/'
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path='pos' element={<POS />} />
          <Route path='products' element={<Products />} />
          <Route path='transactions' element={<Transactions />} />
          <Route path='reports' element={<Reports />} />
          <Route path='settings' element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
