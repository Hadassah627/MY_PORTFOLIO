'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Save, CheckCircle2, FileText, Upload, Download, Eye, Loader2, Link2, Check, AlertCircle } from 'lucide-react'
import { PortfolioProfile } from '@/types/database'

export default function AdminResumePage() {
  const [profile, setProfile] = useState<PortfolioProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/admin/profile')
      .then(res => res.json())
      .then(data => {
        setProfile(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setNotification({ type: 'error', message: 'Please select a valid PDF document.' })
      return
    }

    setUploading(true)
    setNotification(null)

    const formData = new FormData()
    formData.append('resume', file)

    try {
      const res = await fetch('/api/admin/resume/upload', {
        method: 'POST',
        body: formData
      })

      const data = await res.json()

      if (res.ok && data.url) {
        if (profile) {
          setProfile({ ...profile, resume_url: data.url, resume_visible: true })
        }
        setNotification({ type: 'success', message: `Resume "${file.name}" uploaded successfully and linked!` })
      } else {
        setNotification({ type: 'error', message: data.error || 'Upload failed' })
      }
    } catch {
      setNotification({ type: 'error', message: 'An error occurred during file upload.' })
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return
    setSaving(true)
    setSuccess(false)

    try {
      const res = await fetch('/api/admin/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      })
      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-zinc-400">Loading resume details...</div>
  if (!profile) return null

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Resume Management</h1>
        <p className="text-xs text-zinc-400">Upload your PDF resume directly, configure Google Drive links, and control public visibility.</p>
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
        {notification && (
          <div className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
            notification.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
          }`}>
            {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
            <span>{notification.message}</span>
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Resume settings successfully updated.</span>
          </div>
        )}

        {/* Current status card */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white">Active Curriculum Vitae</h3>
              <p className="text-xs text-zinc-400 truncate max-w-md">
                {profile.resume_url ? profile.resume_url : 'No resume linked yet.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {profile.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-300 font-semibold"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </a>
            )}
          </div>
        </div>

        {/* Upload Button Box */}
        <div className="p-6 rounded-2xl border-2 border-dashed border-white/10 hover:border-violet-500/40 bg-white/[0.02] flex flex-col items-center justify-center text-center transition-all">
          <input
            type="file"
            ref={fileInputRef}
            accept=".pdf,application/pdf"
            onChange={handleFileUpload}
            className="hidden"
            id="resume-upload-input"
          />

          <div className="w-12 h-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-3">
            {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
          </div>

          <h4 className="text-sm font-bold text-white mb-1">
            {uploading ? 'Uploading PDF Document...' : 'Upload Resume File (PDF)'}
          </h4>
          <p className="text-xs text-zinc-400 max-w-sm mb-4">
            Select a PDF document from your device. It will be stored and automatically bound as your active portfolio resume.
          </p>

          <label
            htmlFor="resume-upload-input"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer shadow-lg shadow-violet-600/30 transition-all ${
              uploading ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Choose PDF File</span>
          </label>
        </div>

        <form onSubmit={handleSave} className="space-y-4 pt-2">
          {/* Drive or URL Input */}
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-2">
              <Link2 className="w-3.5 h-3.5 text-violet-400" />
              <span>Or Paste Google Drive / Cloud Link</span>
            </label>
            <input
              type="text"
              value={profile.resume_url || ''}
              onChange={(e) => setProfile({ ...profile, resume_url: e.target.value })}
              placeholder="e.g. https://drive.google.com/file/d/.../view?usp=sharing or /uploads/resume.pdf"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-500 font-mono text-xs"
            />
            <span className="text-[11px] text-zinc-500 block mt-1.5">
              Tip: If using Google Drive, make sure the link sharing setting is set to &ldquo;Anyone with the link can view&rdquo;.
            </span>
          </div>

          <label className="flex items-center gap-3 text-xs text-zinc-300 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={profile.resume_visible || false}
              onChange={(e) => setProfile({ ...profile, resume_visible: e.target.checked })}
              className="w-4 h-4 rounded bg-white/5 border-white/10 text-violet-600"
            />
            <span>Enable Public &ldquo;Download Resume&rdquo; Buttons across Navbar and Hero</span>
          </label>

          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Resume Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
