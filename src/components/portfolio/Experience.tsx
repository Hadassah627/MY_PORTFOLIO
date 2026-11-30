'use client'

import React from 'react'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { Experience } from '@/types/database'

interface ExperienceProps {
  experience: Experience[]
}

export function ExperienceSection({ experience }: ExperienceProps) {
  const sorted = [...experience].sort((a, b) => a.display_order - b.display_order)

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Professional Experience
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Industry internships and technical roles focusing on data analysis, machine learning pipelines, and software engineering.
        </p>
      </div>

      {/* Vertical Timeline */}
      <div className="relative border-l border-white/10 ml-6 sm:ml-10 pl-6 sm:pl-10 space-y-8 sm:space-y-12">
        {sorted.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-[37px] sm:-left-[53px] top-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#101114] border-2 border-violet-500 flex items-center justify-center group-hover:scale-125 group-hover:bg-violet-600 transition-all">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-violet-400 group-hover:bg-white" />
            </div>

            {/* Content Card */}
            <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 hover:border-violet-500/40 transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300">
                  {item.employment_type}
                </span>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    {item.start_date} — {item.is_current ? 'Present' : item.end_date}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {item.job_title}
              </h3>
              <h4 className="text-sm sm:text-base font-medium text-violet-400 mb-4">
                {item.organization}
              </h4>

              {item.description && (
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  {item.description}
                </p>
              )}

              {/* Responsibilities list */}
              {item.responsibilities && item.responsibilities.length > 0 && (
                <div className="space-y-2.5 mb-6">
                  {item.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills used */}
              {item.skills_used && item.skills_used.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {item.skills_used.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-zinc-400 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
