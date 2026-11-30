'use client'

import React from 'react'
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react'
import { Certification } from '@/types/database'

interface CertificationsProps {
  certifications: Certification[]
}

export function CertificationsSection({ certifications }: CertificationsProps) {
  if (!certifications || certifications.length === 0) return null

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Certifications & Hackathon Accolades
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Recognitions, competitive engineering awards, and verified credentials.
        </p>
      </div>

      {/* Modern Bento/Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-105 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
                {cert.issue_date && (
                  <span className="text-xs font-mono text-zinc-500">
                    {cert.issue_date}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-violet-300 transition-colors mb-2">
                {cert.title}
              </h3>

              <p className="text-xs font-semibold text-violet-400 mb-3">
                {cert.issuing_organization}
              </p>

              {cert.credential_id && (
                <p className="text-[11px] text-zinc-500 font-mono mb-2">
                  ID: <span className="text-zinc-400">{cert.credential_id}</span>
                </p>
              )}
            </div>

            {cert.credential_url && (
              <div className="pt-4 border-t border-white/5 mt-3">
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5 text-violet-400" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
