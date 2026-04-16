import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { ensureProfile } from '../lib/ensureProfile'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      setUser(data.user)
      if (data.user) {
        try {
          await ensureProfile(data.user)
        } catch (error) {
          console.error('Failed to sync profile:', error)
        }
      }
      setLoading(false)
    })

    const { data } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        try {
          await ensureProfile(session.user)
        } catch (error) {
          console.error('Failed to sync profile:', error)
        }
      }
      setLoading(false)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return { user, loading }
}
