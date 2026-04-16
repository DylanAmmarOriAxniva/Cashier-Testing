import type { User } from '@supabase/supabase-js'
import { supabase } from './supabase'

const getFullName = (user: User) => {
  const rawMeta = user.user_metadata
  if (typeof rawMeta?.full_name === 'string' && rawMeta.full_name.trim()) {
    return rawMeta.full_name
  }

  if (typeof rawMeta?.name === 'string' && rawMeta.name.trim()) {
    return rawMeta.name
  }

  return user.email?.split('@')[0] ?? 'Pengguna'
}

export const ensureProfile = async (user: User) => {
  const payload = {
    id: user.id,
    full_name: getFullName(user),
    avatar_url:
      typeof user.user_metadata?.avatar_url === 'string' ? user.user_metadata.avatar_url : null,
    role: 'kasir',
  }

  const { error } = await supabase.from('profiles').upsert(payload, { onConflict: 'id' })
  if (error) {
    throw error
  }
}
