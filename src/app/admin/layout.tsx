import React from 'react'
import { AdminAuthProvider } from '@/context/AdminAuthContext'
import { AdminLayout } from '@/components/admin/AdminLayout'

export const metadata = {
  title: 'Admin Dashboard | Pulimi Hadassah Kiran Portfolio',
  robots: 'noindex, nofollow'
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminLayout>{children}</AdminLayout>
    </AdminAuthProvider>
  )
}
