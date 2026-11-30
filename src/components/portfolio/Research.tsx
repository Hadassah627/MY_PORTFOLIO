'use client'

import React from 'react'
import { FileText, ExternalLink, Calendar, Users, BookmarkCheck } from 'lucide-react'
import { ResearchPaper } from '@/types/database'

interface ResearchProps {
  papers: ResearchPaper[]
}

export function ResearchSection({ papers }: ResearchProps) {
  if (!papers || papers.length === 0) return null

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
      case 'Under Review': return 'bg-amber-500/10 border-amber-500/30 text-amber-300'
      case 'Preprint': return 'bg-blue-500/10 border-blue-500/30 text-blue-300'
      default: return 'bg-violet-500/10 border-violet-500/30 text-violet-300'
    }
  }

  return (
    <section id="research" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Research & Publications
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Academic papers, exploratory working preprints, and machine learning architectures solving clinical and computational problems.
        </p>
      </div>

      {/* Research Papers List */}
      <div className="space-y-6">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/10 hover:border-violet-500/40 transition-all duration-300 shadow-xl group"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getStatusColor(paper.status)}`}>
                    {paper.status}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    {paper.conference_journal}
                  </span>
                  <span className="text-zinc-600 hidden sm:inline">•</span>
                  <span className="text-xs text-zinc-400 font-mono">
                    {paper.year}
                  </span>
                </div>

                <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight group-hover:text-violet-300 transition-colors">
                  {paper.title}
                </h3>
              </div>

              {paper.paper_url && (
                <a
                  href={paper.paper_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/30 text-violet-300 text-xs font-semibold shrink-0 transition-all w-full sm:w-auto"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Read Paper</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Authors */}
            {paper.authors && paper.authors.length > 0 && (
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-4">
                <Users className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span>Authors: <strong className="text-zinc-200">{paper.authors.join(', ')}</strong></span>
              </div>
            )}

            {/* Abstract */}
            <p className="text-sm text-zinc-300 leading-relaxed mb-5">
              {paper.abstract}
            </p>

            {/* Tags & DOI */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
              <div className="flex flex-wrap gap-1.5">
                {paper.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 text-zinc-400 border border-white/5 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {paper.doi && (
                <span className="text-xs text-zinc-500 font-mono">
                  DOI: <span className="text-zinc-400">{paper.doi}</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
