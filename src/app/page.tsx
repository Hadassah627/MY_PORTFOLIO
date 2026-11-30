import {
  getProfile,
  getHero,
  getSkills,
  getSkillCategories,
  getProjects,
  getResearchPapers,
  getCertifications,
  getExperience,
  getEducation,
  getSocialLinks,
  getWebsiteSettings,
  getSeoSettings
} from '@/lib/portfolio-service'
import { Navbar } from '@/components/portfolio/Navbar'
import { Hero } from '@/components/portfolio/Hero'
import { Projects } from '@/components/portfolio/Projects'
import { ResearchSection } from '@/components/portfolio/Research'
import { CertificationsSection } from '@/components/portfolio/Certifications'
import { Skills } from '@/components/portfolio/Skills'
import { ExperienceSection } from '@/components/portfolio/Experience'
import { EducationSection } from '@/components/portfolio/Education'
import { ContactSection } from '@/components/portfolio/Contact'
import { Footer } from '@/components/portfolio/Footer'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [
    profile,
    hero,
    skills,
    categories,
    projects,
    research,
    certifications,
    experience,
    education,
    socials,
    settings,
    seo
  ] = await Promise.all([
    getProfile(),
    getHero(),
    getSkills(),
    getSkillCategories(),
    getProjects(),
    getResearchPapers(),
    getCertifications(),
    getExperience(),
    getEducation(),
    getSocialLinks(),
    getWebsiteSettings(),
    getSeoSettings()
  ])

  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F5F5] selection:bg-violet-600 selection:text-white">
      <Navbar settings={settings} profile={profile} />
      
      {settings.section_visibility.hero !== false && (
        <Hero hero={hero} profile={profile} socials={socials} />
      )}

      {settings.section_visibility.projects !== false && (
        <Projects projects={projects} />
      )}

      <ResearchSection papers={research} />

      {settings.section_visibility.certifications !== false && (
        <CertificationsSection certifications={certifications} />
      )}

      {settings.section_visibility.skills !== false && (
        <Skills skills={skills} categories={categories} />
      )}

      {settings.section_visibility.experience !== false && (
        <ExperienceSection experience={experience} />
      )}

      {settings.section_visibility.education !== false && (
        <EducationSection education={education} />
      )}

      {settings.section_visibility.contact !== false && (
        <ContactSection profile={profile} socials={socials} />
      )}

      <Footer settings={settings} socials={socials} />
    </main>
  )
}
