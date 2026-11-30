'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Download, Sparkles, Mail, Phone, ExternalLink } from 'lucide-react'
import { HeroContent, PortfolioProfile, SocialLink } from '@/types/database'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'

interface HeroProps {
  hero: HeroContent
  profile: PortfolioProfile
  socials: SocialLink[]
}

export function Hero({ hero, profile, socials }: HeroProps) {
  // Dynamically resolve Drive Resume URL from Social Channels
  const resumeSocial = socials.find(
    s => s.platform.toLowerCase().includes('resume') || 
         s.platform.toLowerCase().includes('cv') || 
         s.platform.toLowerCase().includes('drive')
  )
  const driveResumeUrl = resumeSocial?.url || 'https://drive.google.com/file/d/1s96ui8NRGhF4mn13Exj5I0LowzFBp3Lx/view?usp=drive_link'

  // Filter out resume drive link from the small social icon bubbles
  const filteredSocials = socials.filter(s => 
    s.is_active && 
    !s.platform.toLowerCase().includes('resume') && 
    !s.platform.toLowerCase().includes('cv') &&
    !s.platform.toLowerCase().includes('drive')
  )
  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'github': return <GithubIcon className="w-4 h-4" />
      case 'linkedin': return <LinkedinIcon className="w-4 h-4" />
      case 'phone':
      case 'phone no':
      case 'tel': return <Phone className="w-4 h-4" />
      default: return <Mail className="w-4 h-4" />
    }
  }

  const formatUrl = (url: string, platform: string) => {
    if (!url) return '#'
    const trimmed = url.trim()
    if (trimmed.startsWith('tel:') || trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('mailto:')) {
      return trimmed
    }
    if (platform.toLowerCase().includes('phone') || platform.toLowerCase() === 'tel') {
      const cleanNumber = trimmed.replace(/\s+/g, '')
      return `tel:${cleanNumber.startsWith('+') ? cleanNumber : '+' + cleanNumber}`
    }
    if (platform.toLowerCase() === 'email' || trimmed.includes('@')) {
      return `mailto:${trimmed}`
    }
    return `https://${trimmed}`
  }

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto w-full text-center">
        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-3 leading-[1.15] break-words">
          <span className="text-zinc-400 block text-lg sm:text-2xl md:text-3xl font-medium mb-2 sm:mb-3">
            {hero.headline_greeting || "Hello, I am"}
          </span>
          <span className="gradient-text">
            {profile.full_name || hero.headline_name}
          </span>
        </h1>

        {/* Professional Designation Top Banner */}
        {profile.professional_title && (
          <div className="flex items-center justify-center mb-6 px-2">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-violet-500/30 bg-gradient-to-r from-violet-600/15 via-purple-500/10 to-blue-600/15 text-violet-300 font-semibold text-xs sm:text-sm shadow-lg shadow-violet-500/10 tracking-wide text-center">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-violet-400 shrink-0" />
              <span>{profile.professional_title}</span>
            </div>
          </div>
        )}

        {/* Bio Statement & Description */}
        <div className="max-w-3xl mx-auto mb-8 px-2 sm:px-4">
          {(profile.short_bio || hero.animated_intro) && (
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-zinc-200 mb-3 sm:mb-4 tracking-tight leading-snug">
              &ldquo;{profile.short_bio || hero.animated_intro}&rdquo;
            </p>
          )}
          <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-normal max-w-2xl mx-auto">
            {profile.long_bio || hero.short_description}
          </p>
        </div>

        {/* Call to Actions - Stack on mobile, inline on desktop */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-md sm:max-w-none mx-auto w-full px-4 sm:px-0">
          <Link
            href={hero.primary_btn_link || '#projects'}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm shadow-xl shadow-violet-600/25 hover:shadow-violet-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>{hero.primary_btn_text || 'View Projects'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* View Resume Button (Bound directly to Social Channels Drive Link) */}
          {driveResumeUrl && (
            <a
              href={formatUrl(driveResumeUrl, 'drive')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-violet-500/30 bg-violet-600/10 hover:bg-violet-600/20 text-violet-200 hover:text-white font-medium text-sm backdrop-blur-sm transition-all shadow-md hover:border-violet-500/60 hover:scale-[1.02] active:scale-[0.98]"
            >
              <ExternalLink className="w-4 h-4 text-violet-400" />
              <span>View Resume</span>
            </a>
          )}

          {profile.resume_visible && (
            <a
              href={profile.resume_url || '/resume.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              download="Pulimi_Hadassah_Kiran_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-200 font-medium text-sm backdrop-blur-sm transition-all shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-violet-400" />
              <span>{hero.secondary_btn_text || 'Download Resume'}</span>
            </a>
          )}
        </div>

        {/* Verified Social Presence */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-4">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 mr-1">Connect:</span>
          {filteredSocials.map((item) => (
            <a
              key={item.id}
              href={formatUrl(item.url, item.platform)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.platform}
              className="p-3 sm:p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-violet-600/20 hover:border-violet-500/40 text-zinc-400 hover:text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {getSocialIcon(item.platform)}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
