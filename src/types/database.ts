export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface PortfolioProfile {
  id: string
  full_name: string
  professional_title: string
  short_bio: string
  long_bio: string
  email: string
  location: string
  profile_image_url: string
  resume_url: string
  resume_visible: boolean
  created_at: string
  updated_at: string
}

export interface HeroContent {
  id: string
  badge_text: string
  headline_greeting: string
  headline_name: string
  animated_intro: string
  short_description: string
  primary_btn_text: string
  primary_btn_link: string
  secondary_btn_text: string
  secondary_btn_link: string
  profile_image_url: string
  created_at: string
  updated_at: string
}

export interface AboutContent {
  id: string
  heading: string
  subheading: string
  profile_image_url: string
  professional_intro: string
  academic_background: string
  interests: string
  career_goals: string
  personal_highlights: string
  years_experience: string
  projects_completed: string
  satisfied_clients: string
  created_at: string
  updated_at: string
}

export interface SkillCategory {
  id: string
  name: string
  display_order: number
  created_at: string
}

export interface Skill {
  id: string
  category_id: string
  category_name: string
  name: string
  icon_name: string | null
  proficiency_level: string | null
  display_order: number
  is_featured: boolean
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  slug: string
  title: string
  tagline: string | null
  short_description: string
  category: string
  cover_image_url: string
  github_url: string | null
  live_demo_url: string | null
  problem_statement: string | null
  proposed_solution: string | null
  key_features: string | null
  technical_architecture: string | null
  tech_stack: string[]
  implementation_details: string | null
  challenges_faced: string | null
  outcomes_achieved: string | null
  is_featured: boolean
  is_published: boolean
  display_order: number
  created_at: string
  updated_at: string
}

export interface ResearchPaper {
  id: string
  title: string
  conference_journal: string
  year: string
  authors: string[]
  abstract: string
  paper_url: string | null
  doi: string | null
  status: 'Published' | 'Under Review' | 'Preprint' | 'In Progress'
  tags: string[]
  display_order: number
  created_at: string
  updated_at: string
}

export interface ProjectImage {
  id: string
  project_id: string
  image_url: string
  caption: string | null
  display_order: number
  created_at: string
}

export interface Experience {
  id: string
  organization: string
  job_title: string
  employment_type: string
  location: string
  start_date: string
  end_date: string
  is_current: boolean
  description: string | null
  responsibilities: string[]
  skills_used: string[]
  proof_link: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  department: string
  start_year: string
  end_year: string
  grade_info: string | null
  relevant_coursework: string[]
  achievements: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface Certification {
  id: string
  title: string
  issuing_organization: string
  issue_date: string
  expiration_date: string | null
  credential_id: string | null
  credential_url: string | null
  certificate_image_url: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: string
  title: string
  organization: string | null
  date_awarded: string | null
  description: string | null
  proof_link: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface SocialLink {
  id: string
  platform: string
  url: string
  icon_name: string | null
  display_order: number
  is_active: boolean
  created_at: string
}

export interface ContactMessage {
  id: string
  sender_name: string
  sender_email: string
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

export interface WebsiteSettings {
  id: string
  site_name: string
  site_logo_text: string
  default_theme: 'dark' | 'light' | 'system'
  primary_accent_color: string
  secondary_accent_color: string
  primary_bg_color: string
  secondary_bg_color: string
  font_family: string
  section_visibility: Record<string, boolean>
  nav_labels: Record<string, string>
  footer_text: string
  copyright_text: string
  updated_at: string
}

export interface SeoSettings {
  id: string
  meta_title: string
  meta_description: string
  keywords: string[]
  og_image_url: string
  twitter_card_type: string
  canonical_url: string
  updated_at: string
}
