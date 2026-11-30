'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, FileText, ExternalLink, Sparkles } from 'lucide-react'
import { ResearchPaper } from '@/types/database'

export default function AdminResearchPage() {
  const [papers, setPapers] = useState<ResearchPaper[]>([])
  const [loading, setLoading] = useState(true)
  const [editingPaper, setEditingPaper] = useState<Partial<ResearchPaper> | null>(null)
  const [authorsInput, setAuthorsInput] = useState('')
  const [tagsInput, setTagsInput] = useState('')

  const fetchPapers = async () => {
    try {
      const res = await fetch('/api/admin/research')
      const data = await res.json()
      setPapers(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPapers()
  }, [])

  const handleNew = () => {
    setEditingPaper({
      title: '',
      conference_journal: 'International Conference / Journal / Preprint',
      year: new Date().getFullYear().toString(),
      authors: ['Pulimi Hadassah Kiran'],
      abstract: '',
      paper_url: '',
      doi: '',
      status: 'In Progress',
      tags: ['Machine Learning', 'Artificial Intelligence'],
      display_order: papers.length + 1
    })
    setAuthorsInput('Pulimi Hadassah Kiran')
    setTagsInput('Machine Learning, Artificial Intelligence')
  }

  const handleEdit = (paper: ResearchPaper) => {
    setEditingPaper({ ...paper })
    setAuthorsInput(paper.authors?.join(', ') || '')
    setTagsInput(paper.tags?.join(', ') || '')
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingPaper) return

    const payload = {
      ...editingPaper,
      authors: authorsInput.split(',').map(s => s.trim()).filter(Boolean),
      tags: tagsInput.split(',').map(s => s.trim()).filter(Boolean)
    }

    await fetch('/api/admin/research', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    setEditingPaper(null)
    fetchPapers()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Permanently delete this research publication?')) return
    await fetch(`/api/admin/research?id=${id}`, { method: 'DELETE' })
    fetchPapers()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Research & Publications</h1>
          <p className="text-xs text-zinc-400">Add, edit, or manage scientific papers, preprints, and working publications.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Research Paper</span>
        </button>
      </div>

      {/* Editor Modal */}
      {editingPaper && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-panel w-full max-w-2xl rounded-3xl p-6 sm:p-8 border border-white/10 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-lg font-bold text-white">
                {editingPaper.id ? 'Edit Research Paper' : 'Add Research Paper'}
              </h2>
              <button onClick={() => setEditingPaper(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Paper Title *</label>
                <input
                  type="text"
                  required
                  value={editingPaper.title || ''}
                  onChange={(e) => setEditingPaper({ ...editingPaper, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Conference / Journal / Venue</label>
                  <input
                    type="text"
                    value={editingPaper.conference_journal || ''}
                    onChange={(e) => setEditingPaper({ ...editingPaper, conference_journal: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Year</label>
                  <input
                    type="text"
                    value={editingPaper.year || ''}
                    onChange={(e) => setEditingPaper({ ...editingPaper, year: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Publication Status</label>
                  <select
                    value={editingPaper.status || 'Published'}
                    onChange={(e) => setEditingPaper({ ...editingPaper, status: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  >
                    <option value="Published">Published</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Preprint">Preprint</option>
                    <option value="In Progress">In Progress</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">DOI (optional)</label>
                  <input
                    type="text"
                    value={editingPaper.doi || ''}
                    onChange={(e) => setEditingPaper({ ...editingPaper, doi: e.target.value })}
                    placeholder="10.1145/..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Authors (comma-separated)</label>
                <input
                  type="text"
                  value={authorsInput}
                  onChange={(e) => setAuthorsInput(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Abstract Summary</label>
                <textarea
                  rows={4}
                  value={editingPaper.abstract || ''}
                  onChange={(e) => setEditingPaper({ ...editingPaper, abstract: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Paper Link / PDF URL</label>
                  <input
                    type="text"
                    value={editingPaper.paper_url || ''}
                    onChange={(e) => setEditingPaper({ ...editingPaper, paper_url: e.target.value })}
                    placeholder="https://arxiv.org/..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Keywords / Tags</label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Deep Learning, Health AI"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingPaper(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Paper
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Papers List */}
      <div className="space-y-4">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-start justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/30">
                  {paper.status}
                </span>
                <span className="text-xs text-zinc-400">{paper.conference_journal} • {paper.year}</span>
              </div>

              <h3 className="font-bold text-white text-base mb-1">{paper.title}</h3>
              <p className="text-xs text-zinc-400 line-clamp-2 max-w-3xl mb-3">{paper.abstract}</p>

              <div className="flex flex-wrap gap-1">
                {paper.tags?.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-zinc-300 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEdit(paper)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300"
                title="Edit paper"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(paper.id)}
                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                title="Delete paper"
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
