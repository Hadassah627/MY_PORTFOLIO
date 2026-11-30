import fs from 'fs'
import path from 'path'
import { revalidatePath } from 'next/cache'
import { supabase, isSupabaseConfigured } from './supabase/client'
import {
  fallbackProfile,
  fallbackHero,
  fallbackAbout,
  fallbackSkills,
  fallbackCategories,
  fallbackProjects,
  fallbackExperience,
  fallbackEducation,
  fallbackCertifications,
  fallbackAchievements,
  fallbackSocialLinks,
  fallbackSettings,
  fallbackSeo,
  fallbackMessages
} from './fallback-data'
import {
  PortfolioProfile,
  HeroContent,
  AboutContent,
  Skill,
  SkillCategory,
  Project,
  Experience,
  Education,
  Certification,
  Achievement,
  SocialLink,
  WebsiteSettings,
  SeoSettings,
  ContactMessage,
  ResearchPaper
} from '@/types/database'

const DATA_FILE = path.join(process.cwd(), 'data', 'portfolio_db.json')

function getInitialData() {
  return {
    profile: { ...fallbackProfile },
    hero: { ...fallbackHero },
    about: { ...fallbackAbout },
    skills: [...fallbackSkills],
    categories: [...fallbackCategories],
    projects: [...fallbackProjects],
    experience: [...fallbackExperience],
    education: [...fallbackEducation],
    certifications: [...fallbackCertifications],
    achievements: [...fallbackAchievements],
    socialLinks: [...fallbackSocialLinks],
    settings: { ...fallbackSettings },
    seo: { ...fallbackSeo },
    messages: [...fallbackMessages]
  }
}

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8')
      return JSON.parse(content)
    }
  } catch (err) {
    console.error('Failed to read file store:', err)
  }
  const init = getInitialData()
  saveStore(init)
  return init
}

function saveStore(data: any) {
  try {
    const dir = path.dirname(DATA_FILE)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (err) {
    console.error('Failed to write file store:', err)
  }
}

function revalidateAll() {
  try {
    revalidatePath('/', 'layout')
    revalidatePath('/')
    revalidatePath('/projects/[slug]', 'page')
  } catch (e) {
    // revalidatePath may throw in non-server action context; safely ignore
  }
}

// 1. Profile
export async function getProfile(): Promise<PortfolioProfile> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('portfolio_profile').select('*').single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase profile query failed:', e)
    }
  }
  const store = loadStore()
  return store.profile
}

export async function updateProfile(payload: Partial<PortfolioProfile>): Promise<PortfolioProfile> {
  const store = loadStore()
  const resumeUrl = payload.resume_url !== undefined && payload.resume_url !== '' 
    ? payload.resume_url 
    : (store.profile.resume_url || '/resume.pdf')

  store.profile = { 
    ...store.profile, 
    ...payload, 
    resume_url: resumeUrl,
    updated_at: new Date().toISOString() 
  }

  // Synchronize Hero fields automatically so profile changes take effect everywhere
  if (payload.full_name) {
    store.hero.headline_name = payload.full_name
  }
  if (payload.short_bio) {
    store.hero.animated_intro = payload.short_bio
  }
  if (payload.long_bio) {
    store.hero.short_description = payload.long_bio
  }
  store.hero.updated_at = new Date().toISOString()

  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('portfolio_profile').update(payload).eq('id', store.profile.id)
      await supabase.from('hero_content').update({
        headline_name: payload.full_name,
        animated_intro: payload.short_bio,
        short_description: payload.long_bio
      }).eq('id', store.hero.id)
    } catch (e) {
      console.error('Supabase profile update failed:', e)
    }
  }

  revalidateAll()
  return store.profile
}

// 2. Hero Content
export async function getHero(): Promise<HeroContent> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('hero_content').select('*').single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase hero query failed:', e)
    }
  }
  const store = loadStore()
  return store.hero
}

export async function updateHero(payload: Partial<HeroContent>): Promise<HeroContent> {
  const store = loadStore()
  store.hero = { ...store.hero, ...payload, updated_at: new Date().toISOString() }
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('hero_content').update(payload).eq('id', store.hero.id)
    } catch (e) {
      console.error('Supabase hero update failed:', e)
    }
  }

  revalidateAll()
  return store.hero
}

// 3. About Content
export async function getAbout(): Promise<AboutContent> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('about_content').select('*').single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase about query failed:', e)
    }
  }
  const store = loadStore()
  return store.about
}

export async function updateAbout(payload: Partial<AboutContent>): Promise<AboutContent> {
  const store = loadStore()
  store.about = { ...store.about, ...payload, updated_at: new Date().toISOString() }
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('about_content').update(payload).eq('id', store.about.id)
    } catch (e) {
      console.error('Supabase about update failed:', e)
    }
  }

  revalidateAll()
  return store.about
}

// 4. Skills & Categories
export async function getSkillCategories(): Promise<SkillCategory[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('skill_categories').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase skill_categories query failed:', e)
    }
  }
  const store = loadStore()
  return store.categories
}

export async function getSkills(): Promise<Skill[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('skills').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase skills query failed:', e)
    }
  }
  const store = loadStore()
  return store.skills
}

export async function addSkill(skill: Omit<Skill, 'id' | 'created_at' | 'updated_at'>): Promise<Skill> {
  const store = loadStore()
  const newSkill: Skill = {
    ...skill,
    id: `skill-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.skills.push(newSkill)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('skills').insert(skill)
    } catch (e) {
      console.error('Supabase addSkill error:', e)
    }
  }

  revalidateAll()
  return newSkill
}

export async function updateSkill(id: string, payload: Partial<Skill>): Promise<Skill | null> {
  const store = loadStore()
  const idx = store.skills.findIndex((s: Skill) => s.id === id)
  if (idx !== -1) {
    store.skills[idx] = { ...store.skills[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('skills').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateSkill error:', e)
      }
    }

    revalidateAll()
    return store.skills[idx]
  }
  return null
}

export async function deleteSkill(id: string): Promise<boolean> {
  const store = loadStore()
  store.skills = store.skills.filter((s: Skill) => s.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('skills').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteSkill error:', e)
    }
  }

  revalidateAll()
  return true
}

// 5. Projects
export async function getProjects(): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('projects').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase projects query failed:', e)
    }
  }
  const store = loadStore()
  return store.projects
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase getProjectBySlug query failed:', e)
    }
  }
  const store = loadStore()
  return store.projects.find((p: Project) => p.slug === slug) || null
}

export async function addProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project> {
  const store = loadStore()
  const newProj: Project = {
    ...project,
    id: `proj-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.projects.push(newProj)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('projects').insert(project)
    } catch (e) {
      console.error('Supabase addProject error:', e)
    }
  }

  revalidateAll()
  return newProj
}

export async function updateProject(id: string, payload: Partial<Project>): Promise<Project | null> {
  const store = loadStore()
  const idx = store.projects.findIndex((p: Project) => p.id === id)
  if (idx !== -1) {
    store.projects[idx] = { ...store.projects[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('projects').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateProject error:', e)
      }
    }

    revalidateAll()
    return store.projects[idx]
  }
  return null
}

export async function deleteProject(id: string): Promise<boolean> {
  const store = loadStore()
  store.projects = store.projects.filter((p: Project) => p.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('projects').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteProject error:', e)
    }
  }

  revalidateAll()
  return true
}

// 5.1 Research Papers
export async function getResearchPapers(): Promise<ResearchPaper[]> {
  const store = loadStore()
  return (store.research || []).sort((a: ResearchPaper, b: ResearchPaper) => a.display_order - b.display_order)
}

export async function addResearchPaper(paper: Omit<ResearchPaper, 'id' | 'created_at' | 'updated_at'>): Promise<ResearchPaper> {
  const store = loadStore()
  if (!store.research) store.research = []
  const newPaper: ResearchPaper = {
    ...paper,
    id: `res-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.research.push(newPaper)
  saveStore(store)
  revalidateAll()
  return newPaper
}

export async function updateResearchPaper(id: string, payload: Partial<ResearchPaper>): Promise<ResearchPaper | null> {
  const store = loadStore()
  if (!store.research) store.research = []
  const idx = store.research.findIndex((r: ResearchPaper) => r.id === id)
  if (idx !== -1) {
    store.research[idx] = { ...store.research[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)
    revalidateAll()
    return store.research[idx]
  }
  return null
}

export async function deleteResearchPaper(id: string): Promise<boolean> {
  const store = loadStore()
  if (!store.research) store.research = []
  store.research = store.research.filter((r: ResearchPaper) => r.id !== id)
  saveStore(store)
  revalidateAll()
  return true
}

// 6. Experience
export async function getExperience(): Promise<Experience[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('experience').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase experience query failed:', e)
    }
  }
  const store = loadStore()
  return store.experience
}

export async function addExperience(exp: Omit<Experience, 'id' | 'created_at' | 'updated_at'>): Promise<Experience> {
  const store = loadStore()
  const newExp: Experience = {
    ...exp,
    id: `exp-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.experience.push(newExp)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('experience').insert(exp)
    } catch (e) {
      console.error('Supabase addExperience error:', e)
    }
  }

  revalidateAll()
  return newExp
}

export async function updateExperience(id: string, payload: Partial<Experience>): Promise<Experience | null> {
  const store = loadStore()
  const idx = store.experience.findIndex((e: Experience) => e.id === id)
  if (idx !== -1) {
    store.experience[idx] = { ...store.experience[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('experience').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateExperience error:', e)
      }
    }

    revalidateAll()
    return store.experience[idx]
  }
  return null
}

export async function deleteExperience(id: string): Promise<boolean> {
  const store = loadStore()
  store.experience = store.experience.filter((e: Experience) => e.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('experience').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteExperience error:', e)
    }
  }

  revalidateAll()
  return true
}

// 7. Education
export async function getEducation(): Promise<Education[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('education').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase education query failed:', e)
    }
  }
  const store = loadStore()
  return store.education
}

export async function addEducation(edu: Omit<Education, 'id' | 'created_at' | 'updated_at'>): Promise<Education> {
  const store = loadStore()
  const newEdu: Education = {
    ...edu,
    id: `edu-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.education.push(newEdu)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('education').insert(edu)
    } catch (e) {
      console.error('Supabase addEducation error:', e)
    }
  }

  revalidateAll()
  return newEdu
}

export async function updateEducation(id: string, payload: Partial<Education>): Promise<Education | null> {
  const store = loadStore()
  const idx = store.education.findIndex((e: Education) => e.id === id)
  if (idx !== -1) {
    store.education[idx] = { ...store.education[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('education').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateEducation error:', e)
      }
    }

    revalidateAll()
    return store.education[idx]
  }
  return null
}

export async function deleteEducation(id: string): Promise<boolean> {
  const store = loadStore()
  store.education = store.education.filter((e: Education) => e.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('education').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteEducation error:', e)
    }
  }

  revalidateAll()
  return true
}

// 8. Certifications
export async function getCertifications(): Promise<Certification[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('certifications').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase certifications query failed:', e)
    }
  }
  const store = loadStore()
  return store.certifications
}

export async function addCertification(cert: Omit<Certification, 'id' | 'created_at' | 'updated_at'>): Promise<Certification> {
  const store = loadStore()
  const newCert: Certification = {
    ...cert,
    id: `cert-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.certifications.push(newCert)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('certifications').insert(cert)
    } catch (e) {
      console.error('Supabase addCertification error:', e)
    }
  }

  revalidateAll()
  return newCert
}

export async function updateCertification(id: string, payload: Partial<Certification>): Promise<Certification | null> {
  const store = loadStore()
  const idx = store.certifications.findIndex((c: Certification) => c.id === id)
  if (idx !== -1) {
    store.certifications[idx] = { ...store.certifications[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('certifications').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateCertification error:', e)
      }
    }

    revalidateAll()
    return store.certifications[idx]
  }
  return null
}

export async function deleteCertification(id: string): Promise<boolean> {
  const store = loadStore()
  store.certifications = store.certifications.filter((c: Certification) => c.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('certifications').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteCertification error:', e)
    }
  }

  revalidateAll()
  return true
}

// 9. Achievements
export async function getAchievements(): Promise<Achievement[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('achievements').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase achievements query failed:', e)
    }
  }
  const store = loadStore()
  return store.achievements
}

export async function addAchievement(ach: Omit<Achievement, 'id' | 'created_at' | 'updated_at'>): Promise<Achievement> {
  const store = loadStore()
  const newAch: Achievement = {
    ...ach,
    id: `ach-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  store.achievements.push(newAch)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('achievements').insert(ach)
    } catch (e) {
      console.error('Supabase addAchievement error:', e)
    }
  }

  revalidateAll()
  return newAch
}

export async function updateAchievement(id: string, payload: Partial<Achievement>): Promise<Achievement | null> {
  const store = loadStore()
  const idx = store.achievements.findIndex((a: Achievement) => a.id === id)
  if (idx !== -1) {
    store.achievements[idx] = { ...store.achievements[idx], ...payload, updated_at: new Date().toISOString() }
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('achievements').update(payload).eq('id', id)
      } catch (e) {
        console.error('Supabase updateAchievement error:', e)
      }
    }

    revalidateAll()
    return store.achievements[idx]
  }
  return null
}

export async function deleteAchievement(id: string): Promise<boolean> {
  const store = loadStore()
  store.achievements = store.achievements.filter((a: Achievement) => a.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('achievements').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteAchievement error:', e)
    }
  }

  revalidateAll()
  return true
}

// 10. Social Links
export async function getSocialLinks(): Promise<SocialLink[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('social_links').select('*').order('display_order', { ascending: true })
      if (!error && data && data.length > 0) return data
    } catch (e) {
      console.warn('Supabase social_links query failed:', e)
    }
  }
  const store = loadStore()
  return store.socialLinks
}

export async function updateSocialLinks(links: SocialLink[]): Promise<SocialLink[]> {
  const store = loadStore()
  store.socialLinks = links
  saveStore(store)
  revalidateAll()
  return store.socialLinks
}

// 11. Website Settings
export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('website_settings').select('*').single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase website_settings query failed:', e)
    }
  }
  const store = loadStore()
  return store.settings
}

export async function updateWebsiteSettings(payload: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
  const store = loadStore()
  store.settings = { ...store.settings, ...payload, updated_at: new Date().toISOString() }
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('website_settings').update(payload).eq('id', store.settings.id)
    } catch (e) {
      console.error('Supabase website_settings update failed:', e)
    }
  }

  revalidateAll()
  return store.settings
}

// 12. SEO Settings
export async function getSeoSettings(): Promise<SeoSettings> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('seo_settings').select('*').single()
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase seo_settings query failed:', e)
    }
  }
  const store = loadStore()
  return store.seo
}

export async function updateSeoSettings(payload: Partial<SeoSettings>): Promise<SeoSettings> {
  const store = loadStore()
  store.seo = { ...store.seo, ...payload, updated_at: new Date().toISOString() }
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('seo_settings').update(payload).eq('id', store.seo.id)
    } catch (e) {
      console.error('Supabase seo_settings update failed:', e)
    }
  }

  revalidateAll()
  return store.seo
}

// 13. Contact Messages
export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
      if (!error && data) return data
    } catch (e) {
      console.warn('Supabase contact_messages query failed:', e)
    }
  }
  const store = loadStore()
  return store.messages
}

export async function submitContactMessage(message: { sender_name: string; sender_email: string; subject: string; message: string }): Promise<boolean> {
  const store = loadStore()
  const newMsg: ContactMessage = {
    id: `msg-${Date.now()}`,
    ...message,
    is_read: false,
    created_at: new Date().toISOString()
  }
  store.messages.unshift(newMsg)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('contact_messages').insert(message)
    } catch (e) {
      console.error('Supabase contact submit error:', e)
    }
  }

  return true
}

export async function markMessageRead(id: string, is_read: boolean = true): Promise<boolean> {
  const store = loadStore()
  const msg = store.messages.find((m: ContactMessage) => m.id === id)
  if (msg) {
    msg.is_read = is_read
    saveStore(store)

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('contact_messages').update({ is_read }).eq('id', id)
      } catch (e) {
        console.error('Supabase markMessageRead error:', e)
      }
    }
  }
  return true
}

export async function deleteMessage(id: string): Promise<boolean> {
  const store = loadStore()
  store.messages = store.messages.filter((m: ContactMessage) => m.id !== id)
  saveStore(store)

  if (isSupabaseConfigured()) {
    try {
      await supabase.from('contact_messages').delete().eq('id', id)
    } catch (e) {
      console.error('Supabase deleteMessage error:', e)
    }
  }

  return true
}
