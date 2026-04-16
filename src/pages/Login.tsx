import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import toast from 'react-hot-toast'
import { ensureProfile } from '../lib/ensureProfile'
import { Globe } from 'lucide-react'

export const Login = () => {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)

    if (isRegister) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      })

      if (error) {
        toast.error(`Registrasi gagal: ${error.message}`)
        setLoading(false)
        return
      }

      if (data.user) {
        try {
          await ensureProfile(data.user)
        } catch {
          toast.error('Akun dibuat, tapi profil gagal disimpan otomatis.')
          setLoading(false)
          return
        }
      }

      toast.success('Registrasi berhasil. Silakan login dengan akun kamu.')
      setIsRegister(false)
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      toast.error('Login gagal. Cek kembali email dan password kamu.')
      setLoading(false)
      return
    }

    toast.success('Selamat datang kembali!')
    navigate('/')
    setLoading(false)
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    })

    if (error) {
      toast.error(`Google login gagal: ${error.message}`)
      setLoading(false)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-bg via-surface-2 to-primary-light/30 p-6'>
      <div className='page-fade w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-soft'>
        <div className='mb-8 text-center'>
          <p className='font-heading text-3xl text-primary'>Cursor Cashier</p>
          <p className='mt-2 text-sm text-text-muted'>
            {isRegister ? 'Buat akun baru untuk mulai transaksi' : 'Masuk untuk mulai transaksi'}
          </p>
        </div>
        <form onSubmit={handleSubmit} className='space-y-4'>
          {isRegister && (
            <div>
              <label className='mb-1 block text-sm text-text-muted'>Nama Lengkap</label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
          )}
          <div>
            <label className='mb-1 block text-sm text-text-muted'>Email</label>
            <Input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className='mb-1 block text-sm text-text-muted'>Password</label>
            <Input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <Button className='w-full' type='submit' disabled={loading}>
            {loading ? 'Memproses...' : isRegister ? 'Daftar' : 'Login'}
          </Button>
        </form>
        <div className='my-4 flex items-center gap-3 text-xs text-text-muted'>
          <div className='h-px flex-1 bg-border' />
          <span>atau</span>
          <div className='h-px flex-1 bg-border' />
        </div>
        <Button
          className='w-full'
          type='button'
          variant='ghost'
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <span className='inline-flex items-center gap-2'>
            <Globe size={16} />
            Lanjut dengan Google
          </span>
        </Button>
        <button
          type='button'
          className='mt-4 w-full text-sm text-primary transition hover:opacity-80'
          onClick={() => setIsRegister((prev) => !prev)}
        >
          {isRegister ? 'Sudah punya akun? Login di sini' : 'Belum punya akun? Daftar sekarang'}
        </button>
      </div>
    </div>
  )
}
