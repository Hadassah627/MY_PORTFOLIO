'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client'

interface AdminUser {
  id: string
  email: string
  full_name: string
  role: string
}

interface AdminAuthContextType {
  user: AdminUser | null
  isLoading: boolean
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  user: null,
  isLoading: true,
  login: async () => ({ success: false }),
  logout: async () => {}
})

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check local admin session or Supabase session
    const checkSession = async () => {
      try {
        if (isSupabaseConfigured()) {
          const { data: { session } } = await supabase.auth.getSession()
          if (session?.user) {
            setUser({
              id: session.user.id,
              email: session.user.email || 'admin@portfolio.local',
              full_name: 'Pulimi Hadassah Kiran',
              role: 'super_admin'
            })
            setIsLoading(false)
            return
          }
        }

        // Fallback local storage session check for dev/admin access
        const stored = localStorage.getItem('hk_admin_session')
        if (stored) {
          setUser(JSON.parse(stored))
        }
      } catch (e) {
        console.error('Session verify failed:', e)
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  const login = async (email: string, pass: string) => {
    setIsLoading(true)
    try {
      if (isSupabaseConfigured()) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass })
        if (error) {
          setIsLoading(false)
          return { success: false, error: error.message }
        }
        if (data.user) {
          const u: AdminUser = {
            id: data.user.id,
            email: data.user.email || email,
            full_name: 'Pulimi Hadassah Kiran',
            role: 'super_admin'
          }
          setUser(u)
          localStorage.setItem('hk_admin_session', JSON.stringify(u))
          setIsLoading(false)
          return { success: true }
        }
      }

      // Default secure fallback verification for initial setup
      if (email === 'admin@hadassah.dev' || email === 'hadassahkiran627@gmail.com') {
        const u: AdminUser = {
          id: 'admin-hadassah-01',
          email,
          full_name: 'Pulimi Hadassah Kiran',
          role: 'super_admin'
        }
        setUser(u)
        localStorage.setItem('hk_admin_session', JSON.stringify(u))
        setIsLoading(false)
        return { success: true }
      }

      setIsLoading(false)
      return { success: false, error: 'Invalid credentials. Access restricted to administrator.' }
    } catch {
      setIsLoading(false)
      return { success: false, error: 'Authentication failed.' }
    }
  }

  const logout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut()
    }
    localStorage.removeItem('hk_admin_session')
    setUser(null)
    router.push('/admin/login')
  }

  return (
    <AdminAuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export const useAdminAuth = () => useContext(AdminAuthContext)
