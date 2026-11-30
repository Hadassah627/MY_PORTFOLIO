'use client'

import React, { useState, useEffect } from 'react'
import { Save, CheckCircle2, Palette, Eye, Loader2 } from 'lucide-react'
import { WebsiteSettings } from '@/types/database'

export default function AdminAppearancePage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!settings) return
    setSaving(true)
    setSuccess(false)

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })
      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading appearance options...</div>
  if (!settings) return null

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Website Appearance & Theme</h1>
        <p className="text-xs text-zinc-400">Control visual aesthetics, brand logos, accent palettes, and section visibility toggles.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Appearance settings saved.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Website Brand Title
            </label>
            <input
              type="text"
              value={settings.site_name}
              onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Logo Initials
            </label>
            <input
              type="text"
              value={settings.site_logo_text}
              onChange={(e) => setSettings({ ...settings, site_logo_text: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Primary Accent Color (Hex)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={settings.primary_accent_color}
                onChange={(e) => setSettings({ ...settings, primary_accent_color: e.target.value })}
                className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
              />
              <input
                type="text"
                value={settings.primary_accent_color}
                onChange={(e) => setSettings({ ...settings, primary_accent_color: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Default Mode
            </label>
            <select
              value={settings.default_theme}
              onChange={(e) => setSettings({ ...settings, default_theme: e.target.value as any })}
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm"
            >
              <option value="dark">Dark Theme (Deep Charcoal #101114)</option>
              <option value="light">Light Theme</option>
            </select>
          </div>
        </div>

        {/* Section Visibility Controls */}
        <div className="pt-4 border-t border-white/10">
          <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
            Public Section Visibility
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(settings.section_visibility || {}).map(([sec, isVisible]) => (
              <label key={sec} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-zinc-300 cursor-pointer capitalize">
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => setSettings({
                    ...settings,
                    section_visibility: {
                      ...settings.section_visibility,
                      [sec]: e.target.checked
                    }
                  })}
                  className="rounded text-violet-600"
                />
                <span>{sec}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Appearance</span>
          </button>
        </div>
      </form>
    </div>
  )
}
