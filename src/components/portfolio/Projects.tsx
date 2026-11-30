'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink, Sparkles, FolderCode } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { Project } from '@/types/database'

interface ProjectsProps {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  // Extract unique categories
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]

  // Filter and sort: featured first, then by display_order
  const filtered = projects
    .filter(p => p.is_published)
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .sort((a, b) => {
      if (a.is_featured && !b.is_featured) return -1
      if (!a.is_featured && b.is_featured) return 1
      return a.display_order - b.display_order
    })

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Featured Engineering Projects
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          Selected software systems highlighting deep problem solving, full-stack architecture, and machine learning implementations.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                selectedCategory === cat
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal List Cards */}
      <div className="space-y-4">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-violet-500/40 hover:bg-white/[0.03] transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 group shadow-md"
          >
            {/* Left Content Column */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="font-mono text-xs text-violet-400 font-semibold">
                  {proj.category}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-violet-300 transition-colors mb-1.5">
                {proj.title}
              </h3>

              {proj.tagline && (
                <p className="text-xs font-medium text-zinc-400 mb-2">
                  {proj.tagline}
                </p>
              )}

              <p className="text-xs text-zinc-400 leading-relaxed max-w-3xl line-clamp-2 mb-3">
                {proj.short_description}
              </p>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {proj.tech_stack?.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 text-zinc-300 border border-white/5 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action Column */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between md:justify-end gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-white/5 w-full md:w-auto">
              <Link
                href={`/projects/${proj.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600/10 hover:bg-violet-600/20 text-violet-300 border border-violet-500/30 text-xs font-semibold transition-all group/link flex-1 sm:flex-initial"
              >
                <span>View Architecture</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </Link>

              <div className="flex items-center gap-2">
                {proj.github_url && (
                  <a
                    href={proj.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Repository"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors border border-white/5 min-w-[38px] min-h-[38px] flex items-center justify-center"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {proj.live_demo_url && (
                  <a
                    href={proj.live_demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live Demo"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors border border-white/5 min-w-[38px] min-h-[38px] flex items-center justify-center"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
