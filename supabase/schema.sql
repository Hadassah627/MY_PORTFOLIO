-- ==============================================================================
-- MASTER SUPABASE DATABASE SCHEMA & RLS POLICIES
-- Portfolio + Private Admin CMS
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ADMIN PROFILES
CREATE TABLE IF NOT EXISTS admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'super_admin' CHECK (role IN ('super_admin', 'editor')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PORTFOLIO PROFILE
CREATE TABLE IF NOT EXISTS portfolio_profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL DEFAULT 'Pulimi Hadassah Kiran',
    professional_title TEXT NOT NULL DEFAULT 'Computer Science & Engineering Student | Aspiring Software Developer',
    short_bio TEXT DEFAULT 'Building intelligent solutions through code, creativity, and innovation.',
    long_bio TEXT DEFAULT 'I am a passionate Computer Science and Engineering student at RGUKT RK Valley with deep enthusiasm for full-stack engineering, machine learning, and clean systems architecture.',
    email TEXT NOT NULL DEFAULT 'hadassahkiran627@gmail.com',
    location TEXT DEFAULT 'Andhra Pradesh, India',
    profile_image_url TEXT DEFAULT '/images/profile-placeholder.png',
    resume_url TEXT DEFAULT '',
    resume_visible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. HERO CONTENT
CREATE TABLE IF NOT EXISTS hero_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    badge_text TEXT DEFAULT 'Available for Opportunities',
    headline_greeting TEXT DEFAULT 'Hello, I''m',
    headline_name TEXT DEFAULT 'Pulimi Hadassah Kiran',
    animated_intro TEXT DEFAULT 'Building intelligent solutions through code, creativity and innovation.',
    short_description TEXT DEFAULT 'Aspiring Software Developer passionate about creating elegant, high-impact digital experiences and scalable AI/Web systems.',
    primary_btn_text TEXT DEFAULT 'View Projects',
    primary_btn_link TEXT DEFAULT '#projects',
    secondary_btn_text TEXT DEFAULT 'Download Resume',
    secondary_btn_link TEXT DEFAULT '#contact',
    profile_image_url TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ABOUT CONTENT
CREATE TABLE IF NOT EXISTS about_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    heading TEXT DEFAULT 'About Me',
    subheading TEXT DEFAULT 'Passionate problem solver & software craftsperson',
    profile_image_url TEXT DEFAULT '',
    professional_intro TEXT DEFAULT 'I am a B.Tech Computer Science and Engineering student at Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley, graduating in 2027.',
    academic_background TEXT DEFAULT 'Currently pursuing Bachelor of Technology in Computer Science and Engineering at RGUKT RK Valley with high academic standing and strong foundation in algorithms and software engineering.',
    interests TEXT DEFAULT 'Full-Stack Web Architecture, Machine Learning Systems, Deep Learning, Cloud Scalability, Clean Code & UI/UX Design.',
    career_goals TEXT DEFAULT 'Aspiring to engineer resilient, user-centric software products that solve real-world problems and bridge intelligent computation with intuitive design.',
    personal_highlights TEXT DEFAULT 'Proven track record in building multi-tiered web systems, AI diagnostic solutions, and participating in hackathons and competitive engineering.',
    years_experience TEXT DEFAULT '2+',
    projects_completed TEXT DEFAULT '15+',
    satisfied_clients TEXT DEFAULT '100%',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. SKILL CATEGORIES
CREATE TABLE IF NOT EXISTS skill_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. SKILLS
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES skill_categories(id) ON DELETE CASCADE,
    category_name TEXT NOT NULL,
    name TEXT NOT NULL,
    icon_name TEXT, -- Lucide icon identifier or SVG
    proficiency_level TEXT, -- e.g. 'Advanced', 'Intermediate', 'Core'
    display_order INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PROJECTS
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    tagline TEXT,
    short_description TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Full Stack',
    cover_image_url TEXT DEFAULT '/images/project-placeholder.jpg',
    github_url TEXT,
    live_demo_url TEXT,
    problem_statement TEXT,
    proposed_solution TEXT,
    key_features TEXT, -- JSON array or Markdown
    technical_architecture TEXT,
    tech_stack TEXT[], -- Array of strings e.g. ['React', 'Node.js', 'PostgreSQL']
    implementation_details TEXT,
    challenges_faced TEXT,
    outcomes_achieved TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PROJECT IMAGES
CREATE TABLE IF NOT EXISTS project_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    caption TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. EXPERIENCE
CREATE TABLE IF NOT EXISTS experience (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization TEXT NOT NULL,
    job_title TEXT NOT NULL,
    employment_type TEXT DEFAULT 'Internship', -- Full-time, Internship, Freelance, Part-time
    location TEXT DEFAULT 'Remote',
    start_date TEXT NOT NULL,
    end_date TEXT DEFAULT 'Present',
    is_current BOOLEAN DEFAULT FALSE,
    description TEXT,
    responsibilities TEXT[], -- List of key bullet points
    skills_used TEXT[], -- e.g. ['Python', 'Pandas', 'Machine Learning']
    proof_link TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. EDUCATION
CREATE TABLE IF NOT EXISTS education (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    department TEXT NOT NULL,
    start_year TEXT NOT NULL,
    end_year TEXT NOT NULL,
    grade_info TEXT, -- e.g. CGPA: 8.5/10
    relevant_coursework TEXT[],
    achievements TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CERTIFICATIONS
CREATE TABLE IF NOT EXISTS certifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    issuing_organization TEXT NOT NULL,
    issue_date TEXT NOT NULL,
    expiration_date TEXT,
    credential_id TEXT,
    credential_url TEXT,
    certificate_image_url TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. ACHIEVEMENTS
CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    organization TEXT,
    date_awarded TEXT,
    description TEXT,
    proof_link TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. SOCIAL LINKS
CREATE TABLE IF NOT EXISTS social_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform TEXT NOT NULL, -- 'GitHub', 'LinkedIn', 'Twitter', 'Email', 'LeetCode'
    url TEXT NOT NULL,
    icon_name TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. CONTACT MESSAGES
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_name TEXT NOT NULL,
    sender_email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. RESUME FILES
CREATE TABLE IF NOT EXISTS resume_files (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_size_bytes BIGINT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. WEBSITE SETTINGS
CREATE TABLE IF NOT EXISTS website_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    site_name TEXT DEFAULT 'Hadassah Kiran | Portfolio',
    site_logo_text TEXT DEFAULT 'HK',
    default_theme TEXT DEFAULT 'dark' CHECK (default_theme IN ('dark', 'light', 'system')),
    primary_accent_color TEXT DEFAULT '#8B5CF6', -- Electric violet
    secondary_accent_color TEXT DEFAULT '#60A5FA', -- Soft blue
    primary_bg_color TEXT DEFAULT '#101114',
    secondary_bg_color TEXT DEFAULT '#181A20',
    font_family TEXT DEFAULT 'Inter',
    section_visibility JSONB DEFAULT '{
        "hero": true,
        "about": true,
        "skills": true,
        "projects": true,
        "experience": true,
        "education": true,
        "certifications": true,
        "achievements": true,
        "contact": true
    }'::jsonb,
    nav_labels JSONB DEFAULT '{
        "home": "Home",
        "about": "About",
        "skills": "Skills",
        "projects": "Projects",
        "experience": "Experience",
        "education": "Education",
        "certifications": "Certifications",
        "contact": "Contact"
    }'::jsonb,
    footer_text TEXT DEFAULT 'Crafted with precision, code, and passion.',
    copyright_text TEXT DEFAULT '© 2026 Pulimi Hadassah Kiran. All rights reserved.',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. SEO SETTINGS
CREATE TABLE IF NOT EXISTS seo_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    meta_title TEXT DEFAULT 'Pulimi Hadassah Kiran | Computer Science & Software Developer',
    meta_description TEXT DEFAULT 'Official personal brand and engineering portfolio of Pulimi Hadassah Kiran. Explore full-stack systems, machine learning projects, and technical skills.',
    keywords TEXT[] DEFAULT ARRAY['Pulimi Hadassah Kiran', 'Software Developer', 'Full Stack Engineer', 'Machine Learning', 'RGUKT RK Valley', 'Next.js', 'Python'],
    og_image_url TEXT DEFAULT '/images/og-card.jpg',
    twitter_card_type TEXT DEFAULT 'summary_large_image',
    canonical_url TEXT DEFAULT 'https://hadassahkiran.dev',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS across all tables
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE resume_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_settings ENABLE ROW LEVEL SECURITY;

-- 1. Helper function: Is Authenticated Admin
CREATE OR REPLACE FUNCTION is_admin() 
RETURNS BOOLEAN AS $$
BEGIN
    RETURN (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM admin_profiles WHERE id = auth.uid()
    ));
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. PUBLIC READ POLICIES (Anonymous & Authenticated can view published content)
CREATE POLICY "Public can view portfolio profile" ON portfolio_profile FOR SELECT USING (true);
CREATE POLICY "Public can view hero content" ON hero_content FOR SELECT USING (true);
CREATE POLICY "Public can view about content" ON about_content FOR SELECT USING (true);
CREATE POLICY "Public can view skill categories" ON skill_categories FOR SELECT USING (true);
CREATE POLICY "Public can view skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Public can view published projects" ON projects FOR SELECT USING (is_published = true OR is_admin());
CREATE POLICY "Public can view project images" ON project_images FOR SELECT USING (true);
CREATE POLICY "Public can view experience" ON experience FOR SELECT USING (true);
CREATE POLICY "Public can view education" ON education FOR SELECT USING (true);
CREATE POLICY "Public can view certifications" ON certifications FOR SELECT USING (true);
CREATE POLICY "Public can view achievements" ON achievements FOR SELECT USING (true);
CREATE POLICY "Public can view active social links" ON social_links FOR SELECT USING (is_active = true OR is_admin());
CREATE POLICY "Public can view active resume files" ON resume_files FOR SELECT USING (is_active = true OR is_admin());
CREATE POLICY "Public can view website settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Public can view seo settings" ON seo_settings FOR SELECT USING (true);

-- 3. CONTACT FORM: Public can insert messages with validation
CREATE POLICY "Public can submit contact messages" ON contact_messages 
FOR INSERT WITH CHECK (
    char_length(sender_name) > 1 AND 
    char_length(sender_email) > 3 AND 
    char_length(message) > 5
);

-- 4. ADMIN POLICIES: Full CRUD Access for Authenticated Admins Only
CREATE POLICY "Admin full access admin_profiles" ON admin_profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Admin full access portfolio_profile" ON portfolio_profile FOR ALL USING (is_admin());
CREATE POLICY "Admin full access hero_content" ON hero_content FOR ALL USING (is_admin());
CREATE POLICY "Admin full access about_content" ON about_content FOR ALL USING (is_admin());
CREATE POLICY "Admin full access skill_categories" ON skill_categories FOR ALL USING (is_admin());
CREATE POLICY "Admin full access skills" ON skills FOR ALL USING (is_admin());
CREATE POLICY "Admin full access projects" ON projects FOR ALL USING (is_admin());
CREATE POLICY "Admin full access project_images" ON project_images FOR ALL USING (is_admin());
CREATE POLICY "Admin full access experience" ON experience FOR ALL USING (is_admin());
CREATE POLICY "Admin full access education" ON education FOR ALL USING (is_admin());
CREATE POLICY "Admin full access certifications" ON certifications FOR ALL USING (is_admin());
CREATE POLICY "Admin full access achievements" ON achievements FOR ALL USING (is_admin());
CREATE POLICY "Admin full access social_links" ON social_links FOR ALL USING (is_admin());
CREATE POLICY "Admin full access contact_messages" ON contact_messages FOR ALL USING (is_admin());
CREATE POLICY "Admin full access resume_files" ON resume_files FOR ALL USING (is_admin());
CREATE POLICY "Admin full access website_settings" ON website_settings FOR ALL USING (is_admin());
CREATE POLICY "Admin full access seo_settings" ON seo_settings FOR ALL USING (is_admin());

-- ==============================================================================
-- STORAGE BUCKETS CONFIGURATION
-- ==============================================================================
-- Run in Supabase SQL editor:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('portfolio-assets', 'portfolio-assets', true);
-- CREATE POLICY "Public read portfolio assets" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio-assets');
-- CREATE POLICY "Admin write portfolio assets" ON storage.objects FOR ALL USING (bucket_id = 'portfolio-assets' AND is_admin());
