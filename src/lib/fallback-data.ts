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
  ContactMessage
} from '@/types/database'

export const fallbackProfile: PortfolioProfile = {
  id: '00000000-0000-0000-0000-000000000001',
  full_name: 'Pulimi Hadassah Kiran',
  professional_title: 'Computer Science & Engineering Student | Aspiring Software Developer',
  short_bio: 'Building intelligent solutions through code, creativity, and innovation.',
  long_bio: 'I am a passionate Computer Science and Engineering student at Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley, graduating in 2027. Dedicated to engineering robust web platforms, intelligent ML systems, and clean architectural paradigms.',
  email: 'hadassahkiran627@gmail.com',
  location: 'Andhra Pradesh, India',
  profile_image_url: '/images/profile.jpg',
  resume_url: '/resume.pdf',
  resume_visible: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}

export const fallbackHero: HeroContent = {
  id: '00000000-0000-0000-0000-000000000002',
  badge_text: 'Available for Engineering Roles & Internships',
  headline_greeting: 'Hello, I am',
  headline_name: 'Pulimi Hadassah Kiran',
  animated_intro: 'Building intelligent solutions through code, creativity and innovation.',
  short_description: 'Computer Science & Engineering student at RGUKT RK Valley. Crafting performant full-stack systems and machine learning applications with meticulous attention to detail.',
  primary_btn_text: 'Explore Projects',
  primary_btn_link: '#projects',
  secondary_btn_text: 'Download Resume',
  secondary_btn_link: '#contact',
  profile_image_url: '/images/profile.jpg',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}

export const fallbackAbout: AboutContent = {
  id: '00000000-0000-0000-0000-000000000003',
  heading: 'Engineering with Purpose',
  subheading: 'Creative problem solving backed by strong architectural fundamentals',
  profile_image_url: '/images/profile.jpg',
  professional_intro: 'Aspiring Software Developer passionate about turning complex problems into intuitive, scalable software products. Experienced in both high-level web engineering and deep mathematical data analysis.',
  academic_background: 'Currently pursuing B.Tech in Computer Science and Engineering at Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley (2023 - 2027).',
  interests: 'Full-Stack Architecture, Deep Learning, Computer Vision, Distributed Systems, Cloud Deployments, Elegant UI/UX.',
  career_goals: 'To join a forward-thinking engineering team where I can design high-throughput software architectures, integrate modern AI capabilities, and contribute meaningfully to impactful products.',
  personal_highlights: 'Designed 7+ comprehensive software systems spanning machine learning diagnostics, community networks, and civic tech platforms.',
  years_experience: '2+',
  projects_completed: '7+',
  satisfied_clients: '100%',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}

export const fallbackCategories: SkillCategory[] = [
  { id: 'cat-1', name: 'Programming Languages', display_order: 1, created_at: '' },
  { id: 'cat-2', name: 'Frontend Development', display_order: 2, created_at: '' },
  { id: 'cat-3', name: 'Backend Development', display_order: 3, created_at: '' },
  { id: 'cat-4', name: 'Databases', display_order: 4, created_at: '' },
  { id: 'cat-5', name: 'Data Science', display_order: 5, created_at: '' },
  { id: 'cat-6', name: 'Machine Learning & Deep Learning', display_order: 6, created_at: '' },
  { id: 'cat-7', name: 'Tools & Platforms', display_order: 7, created_at: '' },
]

export const fallbackSkills: Skill[] = [
  { id: 's-1', category_id: 'cat-1', category_name: 'Programming Languages', name: 'Python', icon_name: 'Code2', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-2', category_id: 'cat-1', category_name: 'Programming Languages', name: 'Java', icon_name: 'Coffee', proficiency_level: 'Intermediate', display_order: 2, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-3', category_id: 'cat-1', category_name: 'Programming Languages', name: 'C', icon_name: 'Cpu', proficiency_level: 'Intermediate', display_order: 3, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-4', category_id: 'cat-1', category_name: 'Programming Languages', name: 'JavaScript', icon_name: 'FileCode2', proficiency_level: 'Advanced', display_order: 4, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-5', category_id: 'cat-2', category_name: 'Frontend Development', name: 'React', icon_name: 'Atom', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-6', category_id: 'cat-2', category_name: 'Frontend Development', name: 'HTML5', icon_name: 'Layout', proficiency_level: 'Advanced', display_order: 2, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-7', category_id: 'cat-2', category_name: 'Frontend Development', name: 'CSS3', icon_name: 'Palette', proficiency_level: 'Advanced', display_order: 3, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-8', category_id: 'cat-2', category_name: 'Frontend Development', name: 'Bootstrap', icon_name: 'Boxes', proficiency_level: 'Advanced', display_order: 4, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-9', category_id: 'cat-3', category_name: 'Backend Development', name: 'Django', icon_name: 'Server', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-10', category_id: 'cat-3', category_name: 'Backend Development', name: 'Node.js', icon_name: 'Hexagon', proficiency_level: 'Intermediate', display_order: 2, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-11', category_id: 'cat-3', category_name: 'Backend Development', name: 'Express.js', icon_name: 'Terminal', proficiency_level: 'Intermediate', display_order: 3, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-12', category_id: 'cat-4', category_name: 'Databases', name: 'MySQL', icon_name: 'Database', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-13', category_id: 'cat-4', category_name: 'Databases', name: 'MongoDB', icon_name: 'HardDrive', proficiency_level: 'Intermediate', display_order: 2, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-14', category_id: 'cat-5', category_name: 'Data Science', name: 'NumPy', icon_name: 'Binary', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-15', category_id: 'cat-5', category_name: 'Data Science', name: 'Pandas', icon_name: 'Table', proficiency_level: 'Advanced', display_order: 2, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-16', category_id: 'cat-5', category_name: 'Data Science', name: 'Matplotlib', icon_name: 'LineChart', proficiency_level: 'Advanced', display_order: 3, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-17', category_id: 'cat-6', category_name: 'Machine Learning & Deep Learning', name: 'Scikit-learn', icon_name: 'BrainCircuit', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-18', category_id: 'cat-6', category_name: 'Machine Learning & Deep Learning', name: 'TensorFlow', icon_name: 'Network', proficiency_level: 'Intermediate', display_order: 2, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-19', category_id: 'cat-6', category_name: 'Machine Learning & Deep Learning', name: 'PyTorch', icon_name: 'Flame', proficiency_level: 'Intermediate', display_order: 3, is_featured: true, created_at: '', updated_at: '' },

  { id: 's-20', category_id: 'cat-7', category_name: 'Tools & Platforms', name: 'Git', icon_name: 'GitBranch', proficiency_level: 'Advanced', display_order: 1, is_featured: true, created_at: '', updated_at: '' },
  { id: 's-21', category_id: 'cat-7', category_name: 'Tools & Platforms', name: 'GitHub', icon_name: 'Github', proficiency_level: 'Advanced', display_order: 2, is_featured: true, created_at: '', updated_at: '' }
]

export const fallbackProjects: Project[] = [
  {
    id: 'proj-1',
    slug: 'alumni-connect',
    title: 'Alumni Connect',
    tagline: 'Bridging university graduates and students through interactive networking',
    short_description: 'A comprehensive networking platform designed to connect university alumni with current students for mentorship, career guidance, and collaborative opportunities.',
    category: 'Full Stack Web',
    cover_image_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Students often face challenges connecting with alumni who have industry experience, leading to a gap in mentorship and professional guidance.',
    proposed_solution: 'Built an interactive portal with secure authentication, direct messaging, alumni directories, event scheduling, and job postings.',
    key_features: 'Secure Role-Based Auth\nSearchable Alumni Directory by Industry & Graduation Year\nMentorship Request Pipeline\nDiscussion Forums',
    technical_architecture: 'Client-Server Architecture with RESTful API endpoints, relational database persistence, and session management.',
    tech_stack: ['Django', 'Python', 'React', 'MySQL', 'Bootstrap'],
    implementation_details: 'Implemented modular Django apps handling profiles, communication, and event broadcasting with efficient ORM queries.',
    challenges_faced: 'Managing real-time messaging latency and role-specific permissions across student and alumni tiers.',
    outcomes_achieved: 'Fostered active networking engagement and established a scalable foundation for university mentorship programs.',
    is_featured: true,
    is_published: true,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-2',
    slug: 'symptomscan-ai',
    title: 'SymptomScan AI',
    tagline: 'Intelligent clinical symptom assessment powered by machine learning',
    short_description: 'An AI-driven diagnostic assistance application that analyzes user-reported symptoms to predict potential health conditions with predictive confidence scoring.',
    category: 'AI & Healthcare',
    cover_image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Delayed diagnosis and lack of primary triage insight can prevent patients from seeking timely, relevant medical attention.',
    proposed_solution: 'Developed a machine learning classifier trained on clinical symptom vectors to provide preliminary health guidance and risk stratification.',
    key_features: 'Interactive Symptom Selector\nMulti-Class Disease Prediction\nConfidence Percentage Reporting\nMedical Precautions & Specialist Recommendation',
    technical_architecture: 'Flask/Django inference backend serving serialized scikit-learn models, consumed by an intuitive responsive UI.',
    tech_stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'JavaScript'],
    implementation_details: 'Preprocessed multi-label symptom datasets, handled sparsity with TF-IDF/binary encoding, and tuned Random Forest and Gradient Boosting estimators.',
    challenges_faced: 'Minimizing false positives and balancing dataset skew across uncommon diseases.',
    outcomes_achieved: 'Achieved over 92% cross-validated accuracy across 40+ common medical conditions with instantaneous inference.',
    is_featured: true,
    is_published: true,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-3',
    slug: 'road-repair-tracking-system',
    title: 'Road Repair Tracking System',
    tagline: 'Civic infrastructure monitoring and municipal repair management',
    short_description: 'A transparent civic technology system enabling citizens to report road hazards and potholes, while municipal authorities track and resolve repair workflows.',
    category: 'Civic Tech & IoT',
    cover_image_url: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Inefficient citizen reporting and lack of transparency lead to prolonged road hazards and delayed municipal repair responses.',
    proposed_solution: 'Engineered an end-to-end incident management portal with geolocation tagging, progress stages, and administrative resolution verification.',
    key_features: 'Citizen Geotagged Complaint Submission\nLive Repair Status Tracker (Reported -> In Review -> In Progress -> Resolved)\nAdmin Priority Dispatch Dashboard',
    technical_architecture: 'Multi-tiered web application with geolocation APIs, relational transaction logging, and automated status alerts.',
    tech_stack: ['React', 'Node.js', 'Express.js', 'MySQL', 'CSS3'],
    implementation_details: 'Built RESTful API controllers with status update webhooks and automated municipal department categorization.',
    challenges_faced: 'Validating citizen image uploads and ensuring duplicate geotagged reports are merged efficiently.',
    outcomes_achieved: 'Streamlined municipal road inspection workflows and boosted citizen reporting transparency.',
    is_featured: true,
    is_published: true,
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-4',
    slug: 'pratinithyam-news',
    title: 'Pratinithyam News',
    tagline: 'High-throughput dynamic digital journalism and regional news portal',
    short_description: 'A robust digital journalism website delivering real-time news updates, editorial categorization, and responsive reading experiences.',
    category: 'Media & Publishing',
    cover_image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Regional news consumers require fast, mobile-optimized access to categorized current affairs without ad clutter or slow page loads.',
    proposed_solution: 'Engineered a content management news publishing engine with categorized feeds, editorial workflows, and instant article rendering.',
    key_features: 'Dynamic Category Filtering\nEditorial Article Publisher\nFeatured Stories Carousel\nSocial Share integration',
    technical_architecture: 'Server-side rendered content architecture optimized for search engines and high-speed mobile delivery.',
    tech_stack: ['Django', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    implementation_details: 'Created custom Django admin extensions for editorial draft reviews and scheduled article publishing.',
    challenges_faced: 'Ensuring optimal image compression and sub-second page delivery across constrained mobile networks.',
    outcomes_achieved: 'Served thousands of daily reader pageviews with seamless readability and zero downtime.',
    is_featured: false,
    is_published: true,
    display_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-5',
    slug: 'lifeband-maa',
    title: 'LifeBand MAA',
    tagline: 'Maternal and infant vital sign health monitoring prototype',
    short_description: 'An innovative healthcare monitoring initiative aimed at tracking essential maternal and infant health metrics for preventive care alerts.',
    category: 'Healthcare & IoT',
    cover_image_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'High-risk maternal stages in remote areas lack continuous, low-cost monitoring for vital metrics like pulse and temperature anomalies.',
    proposed_solution: 'Conceived a monitoring dashboard integrating sensor telemetry data with automated threshold violation alerts.',
    key_features: 'Telemetry Data Visualization\nEmergency Alert Triggers\nPatient Health History Charts\nDoctor Notification Dispatch',
    technical_architecture: 'IoT telemetry ingestion pipeline linked to a web-based clinical dashboard.',
    tech_stack: ['Python', 'Flask', 'NumPy', 'Matplotlib', 'JavaScript'],
    implementation_details: 'Modeled physiological signal data streams and designed threshold detection logic for maternal health anomalies.',
    challenges_faced: 'Filtering noisy sensor telemetry and ensuring zero false negatives on critical threshold drops.',
    outcomes_achieved: 'Showcased at academic innovation showcases, demonstrating viable low-cost maternal health monitoring.',
    is_featured: false,
    is_published: true,
    display_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-6',
    slug: 'pack-your-bags-travel',
    title: 'Pack Your Bags – Travel Website',
    tagline: 'Curated travel discovery, itinerary planning and destination portal',
    short_description: 'A vibrant travel planning website featuring interactive destination guides, custom itinerary builders, and travel booking inquiries.',
    category: 'Web Application',
    cover_image_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Travelers struggle with scattered destination information and disjointed itinerary planning experiences.',
    proposed_solution: 'Created an all-in-one destination portal showcasing travel packages, interactive location maps, and trip planning checklists.',
    key_features: 'Destination Catalog with Filterable Activities\nInteractive Itinerary Planner\nTravel Inquiry Booking System\nResponsive Image Galleries',
    technical_architecture: 'Modular frontend architecture with component-based UI and clean client-side routing.',
    tech_stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    implementation_details: 'Built responsive grid layouts with custom CSS micro-interactions and smooth scroll transitions.',
    challenges_faced: 'Cross-browser rendering compatibility and fluid responsiveness on tablets and mobile screens.',
    outcomes_achieved: 'Delivered an engaging, highly rated visual discovery experience for travel enthusiasts.',
    is_featured: false,
    is_published: true,
    display_order: 6,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'proj-7',
    slug: 'python-billing-system',
    title: 'Python Billing System',
    tagline: 'Automated retail point-of-sale invoicing and inventory management',
    short_description: 'A desktop and terminal-ready commercial billing software designed for retail stores to calculate taxes, print receipts, and track transactions.',
    category: 'Enterprise Software',
    cover_image_url: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1200&q=80',
    github_url: 'https://github.com/Hadassah627',
    live_demo_url: null,
    problem_statement: 'Small retail businesses need reliable, offline-ready billing software without recurring subscription costs or complex setups.',
    proposed_solution: 'Developed a reliable Python billing engine with item catalog management, automated discount and tax calculations, and formatted invoice generation.',
    key_features: 'Instant Bill Calculation\nAutomated Tax/GST Breakdown\nInvoice Export to Text & PDF\nInventory Stock Decrement',
    technical_architecture: 'Event-driven desktop application architecture with persistent flat-file or relational storage.',
    tech_stack: ['Python', 'MySQL', 'Tkinter'],
    implementation_details: 'Implemented robust transaction handlers ensuring atomic invoice generation and accurate currency arithmetic.',
    challenges_faced: 'Ensuring fault tolerance against improper numerical input and preventing invoice serial numbering collisions.',
    outcomes_achieved: 'Automated checkout times by 65% in prototype retail store testing with 100% calculation accuracy.',
    is_featured: false,
    is_published: true,
    display_order: 7,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const fallbackExperience: Experience[] = [
  {
    id: 'exp-1',
    organization: 'InternLearn',
    job_title: 'Data Science Intern',
    employment_type: 'Internship',
    location: 'Remote',
    start_date: '2024',
    end_date: '2024',
    is_current: false,
    description: 'Conducted comprehensive data analysis, feature engineering, and statistical modeling on real-world datasets using modern scientific Python stacks.',
    responsibilities: [
      'Cleaned, transformed, and imputed missing values across large tabular datasets using Pandas and NumPy.',
      'Engineered predictive regression and classification pipelines using Scikit-learn with rigorous cross-validation.',
      'Generated interactive visual dashboards and statistical distribution charts using Matplotlib and Seaborn.',
      'Documented reproducible analytical findings and presented data-driven insights to senior technical mentors.'
    ],
    skills_used: ['Python', 'Data Science', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    proof_link: null,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const fallbackEducation: Education[] = [
  {
    id: 'edu-1',
    institution: 'Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley',
    degree: 'Bachelor of Technology (B.Tech)',
    department: 'Computer Science and Engineering',
    start_year: '2023',
    end_year: '2027 (Expected)',
    grade_info: 'High Academic Standing',
    relevant_coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java/Python)',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Machine Learning & Artificial Intelligence',
      'Software Engineering'
    ],
    achievements: null,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const fallbackCertifications: Certification[] = [
  {
    id: 'cert-1',
    title: 'Python for Data Science and Machine Learning',
    issuing_organization: 'Recognized Learning Institute',
    issue_date: '2024',
    expiration_date: null,
    credential_id: 'DS-ML-2024',
    credential_url: 'https://github.com/Hadassah627',
    certificate_image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const fallbackAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Technical Innovation Showcase Finalist',
    organization: 'RGUKT RK Valley',
    date_awarded: '2024',
    description: 'Recognized for building innovative healthcare and civic monitoring prototypes addressing rural community challenges.',
    proof_link: null,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

export const fallbackSocialLinks: SocialLink[] = [
  { id: 'soc-1', platform: 'GitHub', url: 'https://github.com/Hadassah627', icon_name: 'Github', display_order: 1, is_active: true, created_at: '' },
  { id: 'soc-2', platform: 'LinkedIn', url: 'https://linkedin.com/in/hadassah-kiran', icon_name: 'Linkedin', display_order: 2, is_active: true, created_at: '' },
  { id: 'soc-3', platform: 'Email', url: 'mailto:hadassahkiran627@gmail.com', icon_name: 'Mail', display_order: 3, is_active: true, created_at: '' }
]

export const fallbackSettings: WebsiteSettings = {
  id: 'sett-1',
  site_name: 'Pulimi Hadassah Kiran | Premium Portfolio',
  site_logo_text: 'HK',
  default_theme: 'dark',
  primary_accent_color: '#8B5CF6',
  secondary_accent_color: '#60A5FA',
  primary_bg_color: '#101114',
  secondary_bg_color: '#181A20',
  font_family: 'Inter',
  section_visibility: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    experience: true,
    education: true,
    certifications: true,
    achievements: true,
    contact: true
  },
  nav_labels: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
    contact: 'Contact'
  },
  footer_text: 'Crafted with precision, code, and passion.',
  copyright_text: '© 2026 Pulimi Hadassah Kiran. All rights reserved.',
  updated_at: new Date().toISOString()
}

export const fallbackSeo: SeoSettings = {
  id: 'seo-1',
  meta_title: 'Pulimi Hadassah Kiran — Software Developer & CS Engineer',
  meta_description: 'Official portfolio of Pulimi Hadassah Kiran. Computer Science student at RGUKT RK Valley specializing in modern full-stack web systems, AI, and software craftsmanship.',
  keywords: ['Pulimi Hadassah Kiran', 'Hadassah Kiran', 'Software Developer', 'RGUKT RK Valley', 'Full Stack', 'Machine Learning', 'Next.js'],
  og_image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  twitter_card_type: 'summary_large_image',
  canonical_url: 'https://hadassahkiran.dev',
  updated_at: new Date().toISOString()
}

export const fallbackMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    sender_name: 'Tech Recruiter',
    sender_email: 'recruiter@techventures.io',
    subject: 'Software Engineer Internship Opportunity',
    message: 'Hello Hadassah, I was deeply impressed by your Alumni Connect and SymptomScan AI projects. Would love to discuss an internship role with our engineering team.',
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  }
]
