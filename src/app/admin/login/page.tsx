'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, Mail, ShieldAlert, ArrowLeft, Loader2, Sparkles } from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('hadassahkiran627@gmail.com')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAdminAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg('')

    const res = await login(email, password)
    if (res.success) {
      router.push('/admin')
    } else {
      setErrorMsg(res.error || 'Authentication rejected.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#101114] flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Back to Public Site */}
      <Link
        href="/"
        className="absolute top-8 left-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="w-full max-w-md glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative z-10">
        {/* Brand Lock Badge */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-violet-500/25">
          <Lock className="w-6 h-6" />
        </div>

        <h1 className="text-2xl font-bold text-white tracking-tight mb-2">
          Private CMS Dashboard
        </h1>
        <p className="text-sm text-zinc-400 mb-8">
          Authorized portfolio management console for Pulimi Hadassah Kiran.
        </p>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2.5 mb-6">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Admin Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hadassahkiran627@gmail.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 text-sm transition-colors"
              />
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Access Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 text-sm transition-colors"
              />
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 hover:opacity-95 transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Enter Management Console</span>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-zinc-500">
            Protected by Supabase Auth & Row Level Security policies. Public registration disabled.
          </p>
        </div>
      </div>
    </div>
  )
}
