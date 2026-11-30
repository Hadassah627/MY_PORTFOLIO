'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sun, Moon, Download, ArrowUpRight } from 'lucide-react'
import { WebsiteSettings, PortfolioProfile } from '@/types/database'

interface NavbarProps {
  settings: WebsiteSettings
  profile: PortfolioProfile
}

export function Navbar({ settings, profile }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('light')
  }

  const navLinks = [
    { label: settings.nav_labels.home || 'Home', href: '#home', visible: settings.section_visibility.hero !== false },
    { label: settings.nav_labels.projects || 'Projects', href: '#projects', visible: settings.section_visibility.projects !== false },
    { label: 'Research', href: '#research', visible: true },
    { label: 'Certificates', href: '#certifications', visible: settings.section_visibility.certifications !== false },
    { label: settings.nav_labels.skills || 'Skills', href: '#skills', visible: settings.section_visibility.skills !== false },
    { label: settings.nav_labels.experience || 'Experience', href: '#experience', visible: settings.section_visibility.experience !== false },
    { label: settings.nav_labels.education || 'Education', href: '#education', visible: settings.section_visibility.education !== false },
    { label: settings.nav_labels.contact || 'Contact', href: '#contact', visible: settings.section_visibility.contact !== false },
  ].filter(l => l.visible)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 bg-[#101114]/85 backdrop-blur-md border-b border-white/5 shadow-2xl' : 'py-5 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center font-bold text-white tracking-wider shadow-lg shadow-violet-500/25 group-hover:scale-105 transition-transform">
            {settings.site_logo_text || 'HK'}
          </div>
          <span className="font-semibold text-lg tracking-tight text-white/90 group-hover:text-white transition-colors">
            Hadassah<span className="text-violet-400">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 hover:text-white px-3.5 py-1.5 rounded-full transition-colors hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Download Resume Button */}
          {profile.resume_visible && (
            <a
              href={profile.resume_url || '/resume.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              download="Pulimi_Hadassah_Kiran_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 hover:opacity-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          )}
        </div>

        {/* Mobile Hamburger Toggle & Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-zinc-200 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel mt-3 mx-4 p-5 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl bg-[#101114]/95 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors active:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            {profile.resume_visible && (
              <a
                href={profile.resume_url || '/resume.pdf'}
                target="_blank"
                rel="noopener noreferrer"
                download="Pulimi_Hadassah_Kiran_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium text-sm shadow-lg shadow-violet-600/30"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
