'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, Share2, Globe, CheckCircle2, Loader2, Save } from 'lucide-react'
import { SocialLink } from '@/types/database'

export default function AdminSocialPage() {
  const [links, setLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  const fetchSocials = async () => {
    try {
      const res = await fetch('/api/admin/social')
      const data = await res.json()
      setLinks(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSocials()
  }, [])

  const handleAdd = () => {
    const newLink: SocialLink = {
      id: `soc-${Date.now()}`,
      platform: 'New Platform',
      url: 'https://',
      icon_name: 'Globe',
      display_order: links.length + 1,
      is_active: true,
      created_at: new Date().toISOString()
    }
    setLinks([...links, newLink])
  }

  const handleUpdate = (id: string, field: keyof SocialLink, value: any) => {
    setLinks(links.map(l => l.id === id ? { ...l, [field]: value } : l))
  }

  const handleDelete = (id: string) => {
    setLinks(links.filter(l => l.id !== id))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSuccess(false)

    try {
      const res = await fetch('/api/admin/social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(links)
      })

      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading social channels...</div>

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Social Channels & Links</h1>
          <p className="text-xs text-zinc-400">Manage GitHub, LinkedIn, Email, and other professional profile URLs across the site.</p>
        </div>
        <button
          onClick={handleAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Add Channel</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Social links successfully updated and synced with portfolio.</span>
          </div>
        )}

        <div className="space-y-4">
          {links.map((link) => (
            <div
              key={link.id}
              className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center gap-4"
            >
              <div className="w-full sm:w-1/4">
                <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Platform Name</label>
                <input
                  type="text"
                  value={link.platform}
                  onChange={(e) => handleUpdate(link.id, 'platform', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  placeholder="e.g. GitHub, LinkedIn"
                />
              </div>

              <div className="w-full sm:w-1/2">
                <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Profile URL</label>
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => handleUpdate(link.id, 'url', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-violet-500"
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto pt-2 sm:pt-4 justify-between sm:justify-start">
                <label className="flex items-center gap-2 text-xs text-zinc-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={link.is_active}
                    onChange={(e) => handleUpdate(link.id, 'is_active', e.target.checked)}
                    className="rounded text-violet-600"
                  />
                  <span>Active</span>
                </label>

                <button
                  type="button"
                  onClick={() => handleDelete(link.id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs"
                  title="Remove channel"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Social Channels</span>
          </button>
        </div>
      </form>
    </div>
  )
}
