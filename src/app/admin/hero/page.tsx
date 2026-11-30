'use client'

import React, { useState, useEffect } from 'react'
import { Save, CheckCircle2, Sparkles, Loader2 } from 'lucide-react'
import { HeroContent } from '@/types/database'

export default function AdminHeroPage() {
  const [hero, setHero] = useState<HeroContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/admin/hero')
      .then(res => res.json())
      .then(data => {
        setHero(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!hero) return
    setSaving(true)
    setSuccess(false)

    try {
      const res = await fetch('/api/admin/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hero)
      })
      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading hero settings...</div>
  if (!hero) return null

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Hero Section Configuration</h1>
        <p className="text-xs text-zinc-400">Customize the initial impact greeting, animated statement, call-to-actions and destinations.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Hero section successfully saved.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Availability Badge Text
            </label>
            <input
              type="text"
              value={hero.badge_text}
              onChange={(e) => setHero({ ...hero, badge_text: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Salutation / Greeting
            </label>
            <input
              type="text"
              value={hero.headline_greeting}
              onChange={(e) => setHero({ ...hero, headline_greeting: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Animated Introduction Text
          </label>
          <input
            type="text"
            value={hero.animated_intro}
            onChange={(e) => setHero({ ...hero, animated_intro: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Hero Descriptive Paragraph
          </label>
          <textarea
            rows={3}
            value={hero.short_description}
            onChange={(e) => setHero({ ...hero, short_description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Primary Button Text & Target
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={hero.primary_btn_text}
                onChange={(e) => setHero({ ...hero, primary_btn_text: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                placeholder="Button label"
              />
              <input
                type="text"
                value={hero.primary_btn_link}
                onChange={(e) => setHero({ ...hero, primary_btn_link: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                placeholder="Link destination (e.g. #projects)"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Secondary Button Text & Target
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={hero.secondary_btn_text}
                onChange={(e) => setHero({ ...hero, secondary_btn_text: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                placeholder="Button label"
              />
              <input
                type="text"
                value={hero.secondary_btn_link}
                onChange={(e) => setHero({ ...hero, secondary_btn_link: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
                placeholder="Link destination (e.g. #contact)"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-all shadow-lg shadow-violet-600/30 disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Hero Changes</span>
          </button>
        </div>
      </form>
    </div>
  )
}
