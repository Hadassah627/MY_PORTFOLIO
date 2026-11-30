import { createClient, SupabaseClient } from '@supabase/supabase-js'

export const getSupabaseConfig = () => {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').trim()
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '').trim()
  return { url, key }
}

export const isSupabaseConfigured = () => {
  const { url, key } = getSupabaseConfig()
  return Boolean(
    url && 
    key && 
    !url.includes('your-supabase-project-id') && 
    !key.includes('your-supabase-anon-key') &&
    url.startsWith('http')
  )
}

let _supabaseInstance: SupabaseClient | null = null

export const getSupabase = (): SupabaseClient => {
  const { url, key } = getSupabaseConfig()
  if (!_supabaseInstance) {
    _supabaseInstance = createClient(
      url || 'https://placeholder.supabase.co',
      key || 'placeholder-anon-key'
    )
  }
  return _supabaseInstance
}

// Proxy so `supabase.from(...)` always executes against the live runtime client
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabase()
    const val = (client as any)[prop]
    return typeof val === 'function' ? val.bind(client) : val
  }
})
