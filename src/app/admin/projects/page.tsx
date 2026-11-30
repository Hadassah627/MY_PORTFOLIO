'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, Save, X, ExternalLink, Sparkles, FolderGit2 } from 'lucide-react'
import { Project } from '@/types/database'

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null)
  const [techInput, setTechInput] = useState('')

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/admin/projects')
      const data = await res.json()
      setProjects(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  const handleEdit = (proj: Project) => {
    setEditingProject({ ...proj })
    setTechInput(proj.tech_stack?.join(', ') || '')
  }

  const handleNew = () => {
    setEditingProject({
      slug: `project-${Date.now()}`,
      title: '',
      tagline: '',
      short_description: '',
      category: 'Full Stack Web',
      cover_image_url: '',
      github_url: 'https://github.com/Hadassah627',
      live_demo_url: '',
      problem_statement: '',
      proposed_solution: '',
      key_features: '',
      technical_architecture: '',
      tech_stack: ['Python', 'React'],
      implementation_details: '',
      challenges_faced: '',
      outcomes_achieved: '',
      is_featured: false,
      is_published: true,
      display_order: projects.length + 1
    })
    setTechInput('Python, React')
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProject) return

    const payload = {
      ...editingProject,
      tech_stack: techInput.split(',').map(s => s.trim()).filter(Boolean)
    }

    await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    setEditingProject(null)
    fetchProjects()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this project?')) return
    await fetch(`/api/admin/projects?id=${id}`, { method: 'DELETE' })
    fetchProjects()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Projects Management</h1>
          <p className="text-xs text-zinc-400">Create, edit, reorder, feature, and publish software case studies.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-all shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Editing Dialog Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-panel w-full max-w-3xl rounded-3xl p-6 sm:p-8 border border-white/10 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <h2 className="text-lg font-bold text-white">
                {editingProject.id ? 'Edit Project' : 'Create New Project'}
              </h2>
              <button onClick={() => setEditingProject(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={editingProject.category || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Tagline</label>
                  <input
                    type="text"
                    value={editingProject.tagline || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, tagline: e.target.value })}
                    placeholder="Short architectural subtitle"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingProject.short_description || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, short_description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="Django, Python, React, MySQL"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={editingProject.github_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, github_url: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Live Demo URL</label>
                  <input
                    type="text"
                    value={editingProject.live_demo_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, live_demo_url: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Problem Statement</label>
                  <textarea
                    rows={3}
                    value={editingProject.problem_statement || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, problem_statement: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Proposed Architecture Solution</label>
                  <textarea
                    rows={3}
                    value={editingProject.proposed_solution || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, proposed_solution: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500 resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.is_featured || false}
                    onChange={(e) => setEditingProject({ ...editingProject, is_featured: e.target.checked })}
                    className="rounded bg-white/5 border-white/10 text-violet-600"
                  />
                  <span>Mark as Featured Project</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.is_published !== false}
                    onChange={(e) => setEditingProject({ ...editingProject, is_published: e.target.checked })}
                    className="rounded bg-white/5 border-white/10 text-violet-600"
                  />
                  <span>Published to Public Website</span>
                </label>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Project Cards (Clean, No Cover Images) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-violet-500/30 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-zinc-300">
                  {proj.category}
                </span>
                {proj.is_featured && (
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="font-bold text-white text-base mb-1">{proj.title}</h3>
              <p className="text-xs text-zinc-400 line-clamp-2 mb-4 leading-relaxed">{proj.short_description}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {proj.tech_stack?.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-zinc-300 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <span className={`text-[10px] font-semibold ${proj.is_published ? 'text-emerald-400' : 'text-zinc-500'}`}>
                {proj.is_published ? '● Live on Site' : '○ Draft'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEdit(proj)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300"
                  title="Edit project"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(proj.id)}
                  className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                  title="Delete project"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
