'use client'

import React from 'react'
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react'
import { Education } from '@/types/database'

interface EducationProps {
  education: Education[]
}

export function EducationSection({ education }: EducationProps) {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Education & Qualifications
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Formal engineering curriculum, core CS foundations, and academic milestones.
        </p>
      </div>

      <div className="space-y-6">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/10 hover:border-violet-500/40 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-300 text-xs font-semibold mb-3">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{edu.degree}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {edu.institution}
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 mt-1">
                  Department: <span className="text-zinc-200">{edu.department}</span>
                </p>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  <Calendar className="w-3.5 h-3.5 text-violet-400" />
                  {edu.start_year} — {edu.end_year}
                </span>
                {edu.grade_info && (
                  <span className="text-xs font-semibold text-emerald-400">
                    {edu.grade_info}
                  </span>
                )}
              </div>
            </div>

            {/* Relevant Coursework */}
            {edu.relevant_coursework && edu.relevant_coursework.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400 mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                  <span>Key Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.relevant_coursework.map((course) => (
                    <span
                      key={course}
                      className="text-xs px-3 py-1 rounded-lg bg-white/5 text-zinc-300 border border-white/5"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Achievements & Activities */}
            {edu.achievements && (
              <div className="pt-4 border-t border-white/5 flex items-start gap-2 text-sm text-zinc-400">
                <Award className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                <span>{edu.achievements}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
