'use client'

import React, { useState } from 'react'
import { Skill, SkillCategory } from '@/types/database'
import { GithubIcon } from '@/components/ui/SocialIcons'
import { 
  Code2, 
  Coffee, 
  Cpu, 
  FileCode2, 
  Atom, 
  Layout, 
  Palette, 
  Boxes, 
  Server, 
  Hexagon, 
  Terminal, 
  Database, 
  HardDrive, 
  Binary, 
  Table, 
  LineChart, 
  BrainCircuit, 
  Network, 
  Flame, 
  GitBranch, 
  Layers 
} from 'lucide-react'

interface SkillsProps {
  skills: Skill[]
  categories: SkillCategory[]
}

export function Skills({ skills, categories }: SkillsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const getSkillIcon = (iconName: string | null) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5" />
      case 'Coffee': return <Coffee className="w-5 h-5" />
      case 'Cpu': return <Cpu className="w-5 h-5" />
      case 'FileCode2': return <FileCode2 className="w-5 h-5" />
      case 'Atom': return <Atom className="w-5 h-5" />
      case 'Layout': return <Layout className="w-5 h-5" />
      case 'Palette': return <Palette className="w-5 h-5" />
      case 'Boxes': return <Boxes className="w-5 h-5" />
      case 'Server': return <Server className="w-5 h-5" />
      case 'Hexagon': return <Hexagon className="w-5 h-5" />
      case 'Terminal': return <Terminal className="w-5 h-5" />
      case 'Database': return <Database className="w-5 h-5" />
      case 'HardDrive': return <HardDrive className="w-5 h-5" />
      case 'Binary': return <Binary className="w-5 h-5" />
      case 'Table': return <Table className="w-5 h-5" />
      case 'LineChart': return <LineChart className="w-5 h-5" />
      case 'BrainCircuit': return <BrainCircuit className="w-5 h-5" />
      case 'Network': return <Network className="w-5 h-5" />
      case 'Flame': return <Flame className="w-5 h-5" />
      case 'GitBranch': return <GitBranch className="w-5 h-5" />
      case 'Github': return <GithubIcon className="w-5 h-5" />
      default: return <Layers className="w-5 h-5" />
    }
  }

  const categoryList = ['All', ...categories.map(c => c.name)]
  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(s => s.category_name === selectedCategory)

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Skills & Technologies
        </h2>
        <p className="mt-3 text-zinc-400 max-w-xl text-base">
          A comprehensive suite of languages, frameworks, and scientific libraries used to build scalable software.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categoryList.map((cat) => (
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

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-violet-400 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-colors">
                {getSkillIcon(skill.icon_name)}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white text-base tracking-tight mb-1">
                {skill.name}
              </h3>
              <p className="text-xs text-zinc-400 line-clamp-1">
                {skill.category_name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
