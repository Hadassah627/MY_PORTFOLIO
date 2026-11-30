'use client'

import React from 'react'
import { GraduationCap, Compass, Target, Sparkles, MapPin, Mail } from 'lucide-react'
import { AboutContent, PortfolioProfile } from '@/types/database'

interface AboutProps {
  about: AboutContent
  profile: PortfolioProfile
}

export function About({ about, profile }: AboutProps) {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs uppercase tracking-widest font-semibold text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/20 mb-3">
          Identity & Vision
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {about.heading || 'About Me'}
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          {about.subheading || 'Crafting dependable systems and bridging logic with human interfaces'}
        </p>
      </div>

      {/* Bento Grid Editorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-violet-600/20 transition-all" />
          
          <div>
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-violet-500/30 mb-6 bg-zinc-800 shadow-xl">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-zinc-800 to-zinc-900 text-3xl font-extrabold text-violet-400">
                HK
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
              {profile.full_name}
            </h3>
            <p className="text-sm font-medium text-violet-400 mb-4">
              {profile.professional_title}
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {about.professional_intro || profile.long_bio}
            </p>
          </div>

          {/* Location & Academic Affiliation Badges */}
          <div className="pt-6 border-t border-white/10 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <MapPin className="w-4 h-4 text-violet-400 shrink-0" />
              <span>{profile.location || 'RGUKT RK Valley, Andhra Pradesh'}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Mail className="w-4 h-4 text-violet-400 shrink-0" />
              <span>{profile.email}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Key Editorial Blocks */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Academic Background */}
          <div className="glass-panel rounded-3xl p-7 border border-white/10 flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-violet-600/15 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-4">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Academic Foundation</h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {about.academic_background}
            </p>
          </div>

          {/* Core Interests */}
          <div className="glass-panel rounded-3xl p-7 border border-white/10 flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Technical Focus</h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {about.interests}
            </p>
          </div>

          {/* Career Objectives */}
          <div className="glass-panel rounded-3xl p-7 border border-white/10 flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-purple-600/15 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Career Horizon</h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {about.career_goals}
            </p>
          </div>

          {/* Highlights & Engineering Tenets */}
          <div className="glass-panel rounded-3xl p-7 border border-white/10 flex flex-col justify-start">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-semibold text-white mb-2">Philosophy & Quality</h4>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {about.personal_highlights}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
