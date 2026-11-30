'use client'

import React, { useState, useEffect } from 'react'
import { Save, CheckCircle2, BookOpen, Loader2 } from 'lucide-react'
import { AboutContent } from '@/types/database'

export default function AdminAboutPage() {
  const [about, setAbout] = useState<AboutContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/admin/about')
      .then(res => res.json())
      .then(data => {
        setAbout(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!about) return
    setSaving(true)
    setSuccess(false)

    try {
      const res = await fetch('/api/admin/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(about)
      })
      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading about configuration...</div>
  if (!about) return null

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">About Me Configuration</h1>
        <p className="text-xs text-zinc-400">Manage academic credentials, technical focus, career horizon, and highlights.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>About section successfully updated and synced with homepage.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Section Heading
            </label>
            <input
              type="text"
              value={about.heading || ''}
              onChange={(e) => setAbout({ ...about, heading: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Subheading Tagline
            </label>
            <input
              type="text"
              value={about.subheading || ''}
              onChange={(e) => setAbout({ ...about, subheading: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Professional Overview Intro
          </label>
          <textarea
            rows={3}
            value={about.professional_intro || ''}
            onChange={(e) => setAbout({ ...about, professional_intro: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Academic Background
            </label>
            <textarea
              rows={3}
              value={about.academic_background || ''}
              onChange={(e) => setAbout({ ...about, academic_background: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Technical Interests & Focus
            </label>
            <textarea
              rows={3}
              value={about.interests || ''}
              onChange={(e) => setAbout({ ...about, interests: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Career Goals & Objectives
            </label>
            <textarea
              rows={3}
              value={about.career_goals || ''}
              onChange={(e) => setAbout({ ...about, career_goals: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Personal Highlights & Philosophy
            </label>
            <textarea
              rows={3}
              value={about.personal_highlights || ''}
              onChange={(e) => setAbout({ ...about, personal_highlights: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save About Changes</span>
          </button>
        </div>
      </form>
    </div>
  )
}
