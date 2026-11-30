import React from 'react'
import Link from 'next/link'
import {
  FolderGit2,
  Wrench,
  Award,
  Briefcase,
  Mail,
  Clock,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Sparkles
} from 'lucide-react'
import {
  getProjects,
  getSkills,
  getCertifications,
  getExperience,
  getContactMessages,
  getProfile
} from '@/lib/portfolio-service'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardOverview() {
  const [
    projects,
    skills,
    certifications,
    experience,
    messages,
    profile
  ] = await Promise.all([
    getProjects(),
    getSkills(),
    getCertifications(),
    getExperience(),
    getContactMessages(),
    getProfile()
  ])

  const unreadMessagesCount = messages.filter(m => !m.is_read).length

  const stats = [
    { label: 'Published Projects', value: projects.length, icon: FolderGit2, href: '/admin/projects', color: 'from-violet-600 to-indigo-600' },
    { label: 'Active Skills', value: skills.length, icon: Wrench, href: '/admin/skills', color: 'from-blue-600 to-cyan-600' },
    { label: 'Certifications', value: certifications.length, icon: Award, href: '/admin/certifications', color: 'from-emerald-600 to-teal-600' },
    { label: 'Experience Entries', value: experience.length, icon: Briefcase, href: '/admin/experience', color: 'from-amber-600 to-orange-600' },
    { label: 'Total Inquiries', value: messages.length, icon: Mail, href: '/admin/messages', color: 'from-purple-600 to-pink-600', badge: unreadMessagesCount > 0 ? `${unreadMessagesCount} Unread` : null },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Hero */}
      <div className="glass-panel p-8 rounded-3xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Administration Suite</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-3">
            Welcome back, Hadassah
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Manage your personal brand, projects, technologies, credentials, and visitor inquiries. All modifications here update the public portfolio in real-time.
          </p>
        </div>
      </div>

      {/* Real Database Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${stat.color} flex items-center justify-center text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                {stat.badge ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    {stat.badge}
                  </span>
                ) : (
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                )}
              </div>

              <div>
                <span className="block text-2xl font-black text-white mb-1">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-400 font-medium">
                  {stat.label}
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Two Column Grid: Recent Inquiries & Portfolio Quick Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Messages */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Recent Inquiries</h2>
              <p className="text-xs text-zinc-400">Latest messages submitted via the public contact form</p>
            </div>
            <Link href="/admin/messages" className="text-xs font-semibold text-violet-400 hover:text-violet-300">
              View All
            </Link>
          </div>

          {messages.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 text-sm">
              No inquiries received yet.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-white truncate">{msg.sender_name}</span>
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                      )}
                    </div>
                    <span className="text-xs text-violet-300 font-medium block truncate mb-1">{msg.subject}</span>
                    <p className="text-xs text-zinc-400 line-clamp-1">{msg.message}</p>
                  </div>
                  <span className="text-[10px] text-zinc-500 shrink-0">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: System Status & Security */}
        <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white tracking-tight">CMS Health & Integrity</h2>
            </div>
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              Row-Level Security (RLS) policies and authentication barriers are enforcing strict read/write boundaries.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Authenticated Admin</span>
                <span className="font-semibold text-white">{profile.full_name}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Primary Contact Email</span>
                <span className="font-semibold text-zinc-300">{profile.email}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Resume Download Active</span>
                <span className={`font-semibold ${profile.resume_visible ? 'text-emerald-400' : 'text-zinc-500'}`}>
                  {profile.resume_visible ? 'Visible' : 'Hidden'}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Last Profile Update</span>
                <span className="font-semibold text-zinc-400">
                  {new Date(profile.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
            <Link
              href="/admin/profile"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600/10 hover:bg-violet-600/20 border border-violet-500/20 text-violet-300 text-xs font-semibold transition-colors"
            >
              <span>Edit Profile Content</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
