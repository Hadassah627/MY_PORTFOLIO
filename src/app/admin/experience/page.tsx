'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, Briefcase } from 'lucide-react'
import { Experience } from '@/types/database'

export default function AdminExperiencePage() {
  const [experience, setExperience] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [editingExp, setEditingExp] = useState<Partial<Experience> | null>(null)
  const [respInput, setRespInput] = useState('')
  const [skillsInput, setSkillsInput] = useState('')

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/experience')
      const data = await res.json()
      setExperience(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleNew = () => {
    setEditingExp({
      organization: '',
      job_title: '',
      employment_type: 'Internship',
      location: 'Remote',
      start_date: '2024',
      end_date: 'Present',
      is_current: false,
      description: '',
      responsibilities: [],
      skills_used: [],
      display_order: experience.length + 1
    })
    setRespInput('')
    setSkillsInput('')
  }

  const handleEdit = (exp: Experience) => {
    setEditingExp({ ...exp })
    setRespInput(exp.responsibilities?.join('\n') || '')
    setSkillsInput(exp.skills_used?.join(', ') || '')
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingExp) return

    const payload = {
      ...editingExp,
      responsibilities: respInput.split('\n').map(s => s.trim()).filter(Boolean),
      skills_used: skillsInput.split(',').map(s => s.trim()).filter(Boolean)
    }

    await fetch('/api/admin/experience', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    setEditingExp(null)
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience entry?')) return
    await fetch(`/api/admin/experience?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Experience Management</h1>
          <p className="text-xs text-zinc-400">Add, update, or remove internships, roles, and project responsibilities.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Experience</span>
        </button>
      </div>

      {editingExp && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-3xl p-6 border border-white/10 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-base font-bold text-white">
                {editingExp.id ? 'Edit Experience' : 'Add New Experience'}
              </h2>
              <button onClick={() => setEditingExp(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Organization *</label>
                  <input
                    type="text"
                    required
                    value={editingExp.organization || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, organization: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    value={editingExp.job_title || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, job_title: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Employment Type</label>
                  <input
                    type="text"
                    value={editingExp.employment_type || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, employment_type: e.target.value })}
                    placeholder="Internship / Full-time"
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Start Date</label>
                  <input
                    type="text"
                    value={editingExp.start_date || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, start_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">End Date</label>
                  <input
                    type="text"
                    value={editingExp.end_date || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, end_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">General Description</label>
                <textarea
                  rows={2}
                  value={editingExp.description || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Responsibilities (One per line)</label>
                <textarea
                  rows={4}
                  value={respInput}
                  onChange={(e) => setRespInput(e.target.value)}
                  placeholder="Engineered data pipelines...&#10;Tuned machine learning classifiers..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Skills Used (comma-separated)</label>
                <input
                  type="text"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="Python, Pandas, Scikit-learn"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingExp(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Experience List */}
      <div className="space-y-4">
        {experience.map((exp) => (
          <div
            key={exp.id}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-start justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-white">{exp.job_title}</span>
                <span className="text-xs text-violet-400 font-semibold">• {exp.organization}</span>
              </div>
              <span className="text-[11px] text-zinc-500 block mb-2">{exp.start_date} — {exp.end_date}</span>
              <p className="text-xs text-zinc-300 max-w-2xl">{exp.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(exp)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
