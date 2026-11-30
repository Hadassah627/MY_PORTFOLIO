'use client'

import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Edit3, X, Award } from 'lucide-react'
import { Certification } from '@/types/database'

export default function AdminCertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [editingCert, setEditingCert] = useState<Partial<Certification> | null>(null)

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/certifications')
      const data = await res.json()
      setCertifications(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleNew = () => {
    setEditingCert({
      title: '',
      issuing_organization: '',
      issue_date: '2024',
      credential_id: '',
      credential_url: '',
      certificate_image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
      display_order: certifications.length + 1
    })
  }

  const handleEdit = (c: Certification) => {
    setEditingCert({ ...c })
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCert) return

    await fetch('/api/admin/certifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingCert)
    })

    setEditingCert(null)
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this certificate?')) return
    await fetch(`/api/admin/certifications?id=${id}`, { method: 'DELETE' })
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Certifications</h1>
          <p className="text-xs text-zinc-400">Manage verified industry and learning credentials.</p>
        </div>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Certificate</span>
        </button>
      </div>

      {editingCert && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-3xl p-6 border border-white/10">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h2 className="text-base font-bold text-white">
                {editingCert.id ? 'Edit Certificate' : 'Add New Certificate'}
              </h2>
              <button onClick={() => setEditingCert(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingCert.title || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Issuing Organization *</label>
                <input
                  type="text"
                  required
                  value={editingCert.issuing_organization || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, issuing_organization: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Issue Date</label>
                  <input
                    type="text"
                    value={editingCert.issue_date || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, issue_date: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Credential ID</label>
                  <input
                    type="text"
                    value={editingCert.credential_id || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, credential_id: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Verification URL</label>
                <input
                  type="text"
                  value={editingCert.credential_url || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, credential_url: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingCert(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold"
                >
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certifications.map((c) => (
          <div
            key={c.id}
            className="glass-panel p-5 rounded-2xl border border-white/10 flex items-start justify-between gap-4"
          >
            <div>
              <h3 className="font-bold text-white text-sm mb-1">{c.title}</h3>
              <p className="text-xs text-violet-400">{c.issuing_organization}</p>
              <span className="text-[10px] text-zinc-500 block mt-1">Issued: {c.issue_date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleEdit(c)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(c.id)}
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
