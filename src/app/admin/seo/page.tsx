'use client'

import React, { useState, useEffect } from 'react'
import { Save, CheckCircle2, Search, Globe, Loader2 } from 'lucide-react'
import { SeoSettings } from '@/types/database'

export default function AdminSeoPage() {
  const [seo, setSeo] = useState<SeoSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [keywordsInput, setKeywordsInput] = useState('')

  useEffect(() => {
    fetch('/api/admin/seo')
      .then(res => res.json())
      .then(data => {
        setSeo(data)
        setKeywordsInput(data.keywords?.join(', ') || '')
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!seo) return
    setSaving(true)
    setSuccess(false)

    const payload = {
      ...seo,
      keywords: keywordsInput.split(',').map(s => s.trim()).filter(Boolean)
    }

    try {
      const res = await fetch('/api/admin/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading SEO settings...</div>
  if (!seo) return null

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">SEO & Search Metadata</h1>
        <p className="text-xs text-zinc-400">Optimize search engine visibility, Open Graph metadata, canonical links, and social previews.</p>
      </div>

      <form onSubmit={handleSave} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>SEO metadata successfully updated and published.</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Meta Title (Browser Tab & Google Headline)
          </label>
          <input
            type="text"
            required
            value={seo.meta_title || ''}
            onChange={(e) => setSeo({ ...seo, meta_title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Meta Description (Search Snippet)
          </label>
          <textarea
            rows={3}
            value={seo.meta_description || ''}
            onChange={(e) => setSeo({ ...seo, meta_description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
            Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={keywordsInput}
            onChange={(e) => setKeywordsInput(e.target.value)}
            placeholder="Software Developer, Full Stack, Machine Learning, RGUKT"
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Canonical Site URL
            </label>
            <input
              type="text"
              value={seo.canonical_url || ''}
              onChange={(e) => setSeo({ ...seo, canonical_url: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono text-xs focus:outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2">
              Open Graph Sharing Image URL
            </label>
            <input
              type="text"
              value={seo.og_image_url || ''}
              onChange={(e) => setSeo({ ...seo, og_image_url: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono text-xs focus:outline-none focus:border-violet-500"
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
            <span>Save SEO Settings</span>
          </button>
        </div>
      </form>
    </div>
  )
}
