'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUp, Mail } from 'lucide-react'
import { WebsiteSettings, SocialLink } from '@/types/database'
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons'

interface FooterProps {
  settings: WebsiteSettings
  socials: SocialLink[]
}

export function Footer({ settings, socials }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/5 bg-[#101114] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand & Editorial */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center font-bold text-white text-xs">
              {settings.site_logo_text || 'HK'}
            </div>
            <span className="font-semibold text-white tracking-tight">
              Pulimi Hadassah Kiran
            </span>
          </div>
          <p className="text-xs text-zinc-500 max-w-sm">
            {settings.footer_text || 'Designed and engineered with modern web standards and architectural precision.'}
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400">
          <Link href="#home" className="hover:text-white transition-colors">Home</Link>
          <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="#research" className="hover:text-white transition-colors">Research</Link>
          <Link href="#certifications" className="hover:text-white transition-colors">Certifications</Link>
          <Link href="#skills" className="hover:text-white transition-colors">Skills</Link>
          <Link href="#experience" className="hover:text-white transition-colors">Experience</Link>
          <Link href="#education" className="hover:text-white transition-colors">Education</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          <Link href="/admin" className="text-zinc-500 hover:text-zinc-300 transition-colors">Admin Portal</Link>
        </div>

        {/* Back to top */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 text-center text-xs text-zinc-600">
        {settings.copyright_text || '© 2026 Pulimi Hadassah Kiran. All rights reserved.'}
      </div>
    </footer>
  )
}
