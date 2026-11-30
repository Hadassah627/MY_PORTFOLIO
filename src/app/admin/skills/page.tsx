'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, Wrench, Layers } from 'lucide-react'
import { Skill, SkillCategory } from '@/types/database'

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [categories, setCategories] = useState<SkillCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null)

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/skills')
      const data = await res.json()
      setSkills(data.skills)
      setCategories(data.categories)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleNew = () => {
    setEditingSkill({
      category_name: categories[0]?.name || 'Programming Languages',
      name: '',
      icon_name: 'Code2',
      proficiency_level: 'Advanced',
      display_order: skills.length + 1,
      is_featured: true
    })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingSkill) return

    await fetch('/api/admin/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingSkill)
    })

    setEditingSkill(null)
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return
    await fetch(`/api/admin/skills?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Skills & Tech Stack</h1>
          <p className="text-xs text-zinc-400">Add, configure, categorize, and prioritize your technical capabilities.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Skill</span>
        </button>
      </div>

      {editingSkill && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-white/10">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-base font-bold text-white">
                {editingSkill.id ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <button onClick={() => setEditingSkill(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Skill Name *</label>
                <input
                  type="text"
                  required
                  value={editingSkill.name || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Category</label>
                <select
                  value={editingSkill.category_name || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, category_name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Proficiency Level</label>
                  <input
                    type="text"
                    value={editingSkill.proficiency_level || ''}
                    onChange={(e) => setEditingSkill({ ...editingSkill, proficiency_level: e.target.value })}
                    placeholder="e.g. Advanced"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Icon Identifier</label>
                  <input
                    type="text"
                    value={editingSkill.icon_name || ''}
                    onChange={(e) => setEditingSkill({ ...editingSkill, icon_name: e.target.value })}
                    placeholder="e.g. Code2, Atom, BrainCircuit"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Skills Grouped by Category */}
      <div className="space-y-6">
        {categories.map((cat) => {
          const catSkills = skills.filter(s => s.category_name === cat.name)
          return (
            <div key={cat.id} className="glass-panel p-6 rounded-3xl border border-white/10">
              <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-violet-400" />
                <span>{cat.name}</span>
                <span className="text-xs text-zinc-500 font-normal">({catSkills.length})</span>
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {catSkills.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-semibold text-white text-xs block">{s.name}</span>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setEditingSkill(s)}
                        className="p-1 rounded text-zinc-400 hover:text-white"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="p-1 rounded text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
