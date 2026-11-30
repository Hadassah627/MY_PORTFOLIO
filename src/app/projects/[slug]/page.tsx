import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Calendar, Layers, CheckCircle2, AlertTriangle, Trophy } from 'lucide-react'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { getProjectBySlug, getWebsiteSettings, getProfile } from '@/lib/portfolio-service'
import { Navbar } from '@/components/portfolio/Navbar'
import { Footer } from '@/components/portfolio/Footer'

interface ProjectDetailsPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params
  const [project, settings, profile] = await Promise.all([
    getProjectBySlug(slug),
    getWebsiteSettings(),
    getProfile()
  ])

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#101114] text-[#F5F5F5]">
      <Navbar settings={settings} profile={profile} />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Projects</span>
        </Link>

        {/* Hero Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-300">
              {project.category}
            </span>
            {project.is_featured && (
              <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-600 text-white">
                Featured Case Study
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-medium leading-relaxed max-w-3xl">
            {project.tagline || project.short_description}
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 glass-panel rounded-2xl border border-white/10 mb-16">
          <div className="flex flex-wrap gap-2">
            {project.tech_stack?.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-zinc-300 font-mono font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/10 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Repository</span>
              </a>
            )}
            {project.live_demo_url && (
              <a
                href={project.live_demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg shadow-violet-600/30 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Deployment</span>
              </a>
            )}
          </div>
        </div>

        {/* Deep Case Study Sections */}
        <div className="space-y-12">
          {/* Problem & Proposed Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-white mb-3">Problem Statement</h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.problem_statement || 'Details regarding the engineering problem statement.'}
              </p>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-white mb-3">Proposed Architecture Solution</h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.proposed_solution || 'Technical methodology and architecture engineered to solve the problem.'}
              </p>
            </div>
          </div>

          {/* Technical Architecture */}
          {project.technical_architecture && (
            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-5 h-5 text-violet-400" />
                <h2 className="text-xl font-bold text-white">System Architecture & Pipeline</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.technical_architecture}
              </p>
            </div>
          )}

          {/* Key Features */}
          {project.key_features && (
            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <h2 className="text-xl font-bold text-white mb-4">Core Capabilities & Functional Modules</h2>
              <div className="space-y-3">
                {project.key_features.split('\n').filter(Boolean).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Implementation & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <h2 className="text-xl font-bold text-white mb-3">Implementation Details & Challenges</h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.implementation_details || project.challenges_faced || 'Engineered with clean separation of concerns and robust data flow.'}
              </p>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-5 h-5 text-violet-400" />
                <h2 className="text-xl font-bold text-white">Results & Impact</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {project.outcomes_achieved || 'Successfully achieved target milestones and validated with end users.'}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer settings={settings} socials={[]} />
    </div>
  )
}
