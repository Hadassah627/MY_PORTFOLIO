'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, GraduationCap } from 'lucide-react'
import { Education } from '@/types/database'

export default function AdminEducationPage() {
  const [education, setEducation] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)
  const [editingEdu, setEditingEdu] = useState<Partial<Education> | null>(null)
  const [courseworkInput, setCourseworkInput] = useState('')

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/education')
      const data = await res.json()
      setEducation(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleNew = () => {
    setEditingEdu({
      institution: '',
      degree: 'B.Tech',
      department: 'Computer Science and Engineering',
      start_year: '2023',
      end_year: '2027',
      grade_info: '',
      relevant_coursework: [],
      achievements: '',
      display_order: education.length + 1
    })
    setCourseworkInput('')
  }

  const handleEdit = (edu: Education) => {
    setEditingEdu({ ...edu })
    setCourseworkInput(edu.relevant_coursework?.join(', ') || '')
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEdu) return

    const payload = {
      ...editingEdu,
      relevant_coursework: courseworkInput.split(',').map(s => s.trim()).filter(Boolean)
    }

    await fetch('/api/admin/education', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    setEditingEdu(null)
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this education entry?')) return
    await fetch(`/api/admin/education?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Education Management</h1>
          <p className="text-xs text-zinc-400">Manage academic degrees, institutions, departments, and course curricula.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Qualification</span>
        </button>
      </div>

      {editingEdu && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-3xl p-6 border border-white/10 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-base font-bold text-white">
                {editingEdu.id ? 'Edit Qualification' : 'Add New Qualification'}
              </h2>
              <button onClick={() => setEditingEdu(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Institution Name *</label>
                <input
                  type="text"
                  required
                  value={editingEdu.institution || ''}
                  onChange={(e) => setEditingEdu({ ...editingEdu, institution: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Degree *</label>
                  <input
                    type="text"
                    required
                    value={editingEdu.degree || ''}
                    onChange={(e) => setEditingEdu({ ...editingEdu, degree: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Department</label>
                  <input
                    type="text"
                    value={editingEdu.department || ''}
                    onChange={(e) => setEditingEdu({ ...editingEdu, department: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Start Year</label>
                  <input
                    type="text"
                    value={editingEdu.start_year || ''}
                    onChange={(e) => setEditingEdu({ ...editingEdu, start_year: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">End Year</label>
                  <input
                    type="text"
                    value={editingEdu.end_year || ''}
                    onChange={(e) => setEditingEdu({ ...editingEdu, end_year: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Grade / CGPA</label>
                  <input
                    type="text"
                    value={editingEdu.grade_info || ''}
                    onChange={(e) => setEditingEdu({ ...editingEdu, grade_info: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Relevant Coursework (comma-separated)</label>
                <input
                  type="text"
                  value={courseworkInput}
                  onChange={(e) => setCourseworkInput(e.target.value)}
                  placeholder="Data Structures, Algorithms, Operating Systems, Machine Learning"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingEdu(null)}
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

      {/* Education List */}
      <div className="space-y-4">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-start justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-white">{edu.institution}</span>
                <span className="text-xs text-violet-400 font-semibold">• {edu.degree}</span>
              </div>
              <span className="text-[11px] text-zinc-500 block mb-2">{edu.department} ({edu.start_year} — {edu.end_year})</span>
              <div className="flex flex-wrap gap-1">
                {edu.relevant_coursework?.map((c) => (
                  <span key={c} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(edu)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(edu.id)}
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
