'use client'

import React, { useState } from 'react'
import { Mail, Send, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { PortfolioProfile, SocialLink } from '@/types/database'

interface ContactProps {
  profile: PortfolioProfile
  socials: SocialLink[]
}

export function ContactSection({ profile, socials }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        setStatus('success')
        setStatusMessage('Thank you! Your message has been recorded and WhatsApp is opening...')

        // Construct formatted WhatsApp message
        const whatsappText = encodeURIComponent(
          `Hello Hadassah,\n\nNew message from portfolio:\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`
        )
        const whatsappUrl = `https://wa.me/917780567637?text=${whatsappText}`

        // Open WhatsApp in a new tab/app window
        window.open(whatsappUrl, '_blank')

        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        const err = await res.json()
        setStatus('error')
        setStatusMessage(err.error || 'Failed to submit message. Please try again.')
      }
    } catch {
      setStatus('error')
      setStatusMessage('Network error occurred. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Let’s Build Something Remarkable
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Whether you have an internship opportunity, a project collaboration, or simply want to connect, feel free to send a message.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Column: Direct Contacts */}
        <div className="lg:col-span-5 glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
              Direct Communication
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mb-6 sm:mb-8 leading-relaxed">
              I am actively reviewing full-stack engineering and machine learning internship opportunities. Drop an email or message below.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs uppercase tracking-wider text-zinc-400">Email Address</span>
                  <a href={`mailto:${profile.email}`} className="text-xs sm:text-sm font-semibold text-white hover:text-violet-400 transition-colors break-all">
                    {profile.email}
                  </a>
                </div>
              </div>

              {profile.location && (
                <div className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] sm:text-xs uppercase tracking-wider text-zinc-400">Base Location</span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {profile.location}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 block mb-3">
              Social Channels
            </span>
            <div className="flex flex-wrap gap-2">
              {socials.filter(s => !s.platform.toLowerCase().includes('resume') && !s.platform.toLowerCase().includes('cv')).map((s) => {
                const href = s.url.startsWith('http://') || s.url.startsWith('https://') || s.url.startsWith('mailto:')
                  ? s.url
                  : s.platform.toLowerCase() === 'email' || s.url.includes('@')
                    ? `mailto:${s.url.trim()}`
                    : `https://${s.url.trim()}`
                return (
                  <a
                    key={s.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-violet-600/20 hover:border-violet-500/40 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white transition-all min-h-[38px] inline-flex items-center"
                  >
                    {s.platform}
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors text-base sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@organization.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors text-base sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                placeholder="Software Engineering Collaboration / Internship"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
                Message Content *
              </label>
              <textarea
                required
                rows={5}
                placeholder="Share project details, requirements, or greetings..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 transition-colors text-base sm:text-sm resize-none"
              />
            </div>

            {/* Notification alert states */}
            {status === 'success' && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 hover:opacity-95 transition-all disabled:opacity-50"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Transmitting Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
