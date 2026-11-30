'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, Trophy } from 'lucide-react'
import { Achievement } from '@/types/database'

export default function AdminAchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(true)
  const [editingAch, setEditingAch] = useState<Partial<Achievement> | null>(null)

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/achievements')
      const data = await res.json()
      setAchievements(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleNew = () => {
    setEditingAch({
      title: '',
      organization: 'RGUKT RK Valley',
      date_awarded: '2024',
      description: '',
      proof_link: '',
      display_order: achievements.length + 1
    })
  }

  const handleEdit = (a: Achievement) => {
    setEditingAch({ ...a })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingAch) return

    await fetch('/api/admin/achievements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingAch)
    })

    setEditingAch(null)
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this achievement?')) return
    await fetch(`/api/admin/achievements?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Achievements & Honors</h1>
          <p className="text-xs text-zinc-400">Manage competition milestones, hackathons, and awards.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Achievement</span>
        </button>
      </div>

      {editingAch && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-white/10">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-base font-bold text-white">
                {editingAch.id ? 'Edit Achievement' : 'Add New Achievement'}
              </h2>
              <button onClick={() => setEditingAch(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingAch.title || ''}
                  onChange={(e) => setEditingAch({ ...editingAch, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Organization</label>
                  <input
                    type="text"
                    value={editingAch.organization || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, organization: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Date Awarded</label>
                  <input
                    type="text"
                    value={editingAch.date_awarded || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, date_awarded: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingAch.description || ''}
                  onChange={(e) => setEditingAch({ ...editingAch, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingAch(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="space-y-4">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="glass-panel p-5 rounded-2xl border border-white/10 flex items-start justify-between gap-4"
          >
            <div>
              <h3 className="font-bold text-white text-sm mb-1">{a.title}</h3>
              <p className="text-xs text-violet-400">{a.organization} • {a.date_awarded}</p>
              <p className="text-xs text-zinc-400 mt-2">{a.description}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleEdit(a)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(a.id)}
                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
