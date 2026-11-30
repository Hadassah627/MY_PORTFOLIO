'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  User,
  Sparkles,
  BookOpen,
  Wrench,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Award,
  Trophy,
  FileText,
  Mail,
  Share2,
  Palette,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'

const navItems = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Profile Identity', href: '/admin/profile', icon: User },
  { label: 'Hero Section', href: '/admin/hero', icon: Sparkles },
  { label: 'About Me', href: '/admin/about', icon: BookOpen },
  { label: 'Skills & Tech', href: '/admin/skills', icon: Wrench },
  { label: 'Projects & Case Studies', href: '/admin/projects', icon: FolderGit2 },
  { label: 'Research & Papers', href: '/admin/research', icon: FileText },
  { label: 'Experience', href: '/admin/experience', icon: Briefcase },
  { label: 'Education', href: '/admin/education', icon: GraduationCap },
  { label: 'Certifications', href: '/admin/certifications', icon: Award },
  { label: 'Achievements', href: '/admin/achievements', icon: Trophy },
  { label: 'Resume Management', href: '/admin/resume', icon: FileText },
  { label: 'Contact Messages', href: '/admin/messages', icon: Mail },
  { label: 'Social Channels', href: '/admin/social', icon: Share2 },
  { label: 'Appearance & Theme', href: '/admin/appearance', icon: Palette },
  { label: 'SEO & Metadata', href: '/admin/seo', icon: Search },
  { label: 'Admin Security', href: '/admin/settings', icon: Settings },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAdminAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && !user && pathname !== '/admin/login') {
      router.push('/admin/login')
    }
  }, [user, isLoading, pathname, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#101114] flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-violet-500" />
      </div>
    )
  }

  if (!user && pathname !== '/admin/login') {
    return null
  }

  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-[#101114] text-[#F5F5F5] flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex w-72 flex-col bg-[#14151B] border-r border-white/5 sticky top-0 h-screen overflow-y-auto">
        {/* Brand */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center font-bold text-white shadow-lg shadow-violet-500/20 text-sm">
              HK
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-white block">
                Portfolio CMS
              </span>
              <span className="text-[10px] text-violet-400 font-semibold uppercase tracking-wider block">
                Private Admin
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  active
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/25'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {active && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            )
          })}
        </nav>

        {/* Footer Admin Info */}
        <div className="p-4 border-t border-white/5 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300 font-medium transition-colors"
          >
            <span>Live Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
          </Link>

          <button
            onClick={logout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-[#14151B]/80 backdrop-blur-md border-b border-white/5 px-6 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white/5 text-zinc-300"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-semibold text-sm text-zinc-200">
              Pulimi Hadassah Kiran — Content Architecture
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>CMS Active</span>
            </div>

            <div className="w-8 h-8 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-xs font-bold text-violet-300">
              HK
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 sm:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 bg-[#14151B] border-r border-white/5 flex flex-col h-full z-10 p-4">
            <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
              <span className="font-bold text-sm text-white">Admin Navigation</span>
              <button onClick={() => setSidebarOpen(false)} className="p-2 text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium ${
                      active ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}
