'use client'

import React, { useState, useEffect } from 'react'
import { Mail, CheckCircle2, Trash2, Search, Eye, Clock, User } from 'lucide-react'
import { ContactMessage } from '@/types/database'

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)

  const fetchMessages = async () => {
    try {
      const res = await fetch('/api/admin/messages')
      const data = await res.json()
      setMessages(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const handleToggleRead = async (msg: ContactMessage) => {
    await fetch(`/api/admin/messages?id=${msg.id}&is_read=${!msg.is_read}`, { method: 'PATCH' })
    fetchMessages()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Permanently delete this inquiry?')) return
    await fetch(`/api/admin/messages?id=${id}`, { method: 'DELETE' })
    if (selectedMessage?.id === id) setSelectedMessage(null)
    fetchMessages()
  }

  const filtered = messages.filter(m =>
    m.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.sender_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.message.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Contact Messages & Inquiries</h1>
          <p className="text-xs text-zinc-400">Review direct communications submitted from your portfolio.</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search inquiries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-violet-500"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="glass-panel p-8 rounded-3xl text-center text-zinc-500 text-xs">
              No matching messages found.
            </div>
          ) : (
            filtered.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                className={`glass-panel p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedMessage?.id === msg.id
                    ? 'border-violet-500 bg-violet-600/10'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    {!msg.is_read && (
                      <span className="w-2 h-2 rounded-full bg-violet-400" />
                    )}
                    <span className="font-semibold text-white text-xs">{msg.sender_name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="text-xs font-medium text-violet-300 truncate mb-1">{msg.subject}</h4>
                <p className="text-[11px] text-zinc-400 line-clamp-2">{msg.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Message Viewer Pane */}
        <div className="lg:col-span-7">
          {selectedMessage ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-start justify-between border-b border-white/10 pb-5">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">{selectedMessage.subject}</h2>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="text-white font-medium">{selectedMessage.sender_name}</span>
                    <span>•</span>
                    <a href={`mailto:${selectedMessage.sender_email}`} className="text-violet-400 hover:underline">
                      {selectedMessage.sender_email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleRead(selectedMessage)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-xs"
                    title={selectedMessage.is_read ? 'Mark as Unread' : 'Mark as Read'}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${selectedMessage.is_read ? 'text-emerald-400' : ''}`} />
                  </button>
                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                  Transmitted Message
                </span>
                <p className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line p-5 rounded-2xl bg-white/5 border border-white/5">
                  {selectedMessage.message}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Received {new Date(selectedMessage.created_at).toLocaleString()}
                </span>
                <a
                  href={`mailto:${selectedMessage.sender_email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-12 rounded-3xl border border-white/10 text-center text-zinc-500 text-sm flex flex-col items-center justify-center min-h-[300px]">
              <Mail className="w-10 h-10 text-zinc-600 mb-3" />
              <span>Select an inquiry from the inbox to read full details.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
