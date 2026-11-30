-- ==============================================================================
-- INITIAL SEED DATA SCRIPT
-- Real Data for Pulimi Hadassah Kiran
-- ==============================================================================

-- 1. Initialize Profile
INSERT INTO portfolio_profile (
    full_name,
    professional_title,
    short_bio,
    long_bio,
    email,
    location,
    profile_image_url,
    resume_url,
    resume_visible
) VALUES (
    'Pulimi Hadassah Kiran',
    'Computer Science & Engineering Student | Aspiring Software Developer',
    'Building intelligent solutions through code, creativity, and innovation.',
    'I am a Computer Science and Engineering student at Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley, graduating in 2027. Dedicated to engineering robust web platforms, intelligent ML systems, and clean architectural paradigms.',
    'hadassahkiran627@gmail.com',
    'Andhra Pradesh, India',
    '/images/profile.jpg',
    '/resume.pdf',
    true
) ON CONFLICT DO NOTHING;

-- 2. Hero Content
INSERT INTO hero_content (
    badge_text,
    headline_greeting,
    headline_name,
    animated_intro,
    short_description,
    primary_btn_text,
    primary_btn_link,
    secondary_btn_text,
    secondary_btn_link
) VALUES (
    'Available for Engineering Roles & Internships',
    'Hello, I am',
    'Pulimi Hadassah Kiran',
    'Building intelligent solutions through code, creativity and innovation.',
    'Computer Science & Engineering student at RGUKT RK Valley. Crafting performant full-stack systems and machine learning applications with meticulous attention to detail.',
    'Explore Projects',
    '#projects',
    'Download Resume',
    '#contact'
) ON CONFLICT DO NOTHING;

-- 3. About Content
INSERT INTO about_content (
    heading,
    subheading,
    professional_intro,
    academic_background,
    interests,
    career_goals,
    personal_highlights,
    years_experience,
    projects_completed,
    satisfied_clients
) VALUES (
    'Engineering with Purpose',
    'Creative problem solving backed by strong architectural fundamentals',
    'Aspiring Software Developer passionate about turning complex problems into intuitive, scalable software products. Experienced in both high-level web engineering and deep mathematical data analysis.',
    'Currently pursuing B.Tech in Computer Science and Engineering at Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley (2023 - 2027).',
    'Full-Stack Architecture, Deep Learning, Computer Vision, Distributed Systems, Cloud Deployments, Elegant UI/UX.',
    'To join a forward-thinking engineering team where I can design high-throughput software architectures, integrate modern AI capabilities, and contribute meaningfully to impactful products.',
    'Designed 7+ comprehensive software systems spanning machine learning diagnostics, community networks, and civic tech platforms.',
    '2+',
    '7+',
    '100%'
) ON CONFLICT DO NOTHING;

-- 4. Skill Categories & Skills
DO $$
DECLARE
    cat_lang UUID;
    cat_fe UUID;
    cat_be UUID;
    cat_db UUID;
    cat_ds UUID;
    cat_ml UUID;
    cat_tools UUID;
BEGIN
    INSERT INTO skill_categories (name, display_order) VALUES ('Programming Languages', 1) RETURNING id INTO cat_lang;
    INSERT INTO skill_categories (name, display_order) VALUES ('Frontend Development', 2) RETURNING id INTO cat_fe;
    INSERT INTO skill_categories (name, display_order) VALUES ('Backend Development', 3) RETURNING id INTO cat_be;
    INSERT INTO skill_categories (name, display_order) VALUES ('Databases', 4) RETURNING id INTO cat_db;
    INSERT INTO skill_categories (name, display_order) VALUES ('Data Science', 5) RETURNING id INTO cat_ds;
    INSERT INTO skill_categories (name, display_order) VALUES ('Machine Learning & Deep Learning', 6) RETURNING id INTO cat_ml;
    INSERT INTO skill_categories (name, display_order) VALUES ('Tools & Platforms', 7) RETURNING id INTO cat_tools;

    -- Programming Languages
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_lang, 'Programming Languages', 'Python', 'Code2', 'Advanced', 1),
    (cat_lang, 'Programming Languages', 'Java', 'Coffee', 'Intermediate', 2),
    (cat_lang, 'Programming Languages', 'C', 'Cpu', 'Intermediate', 3),
    (cat_lang, 'Programming Languages', 'JavaScript', 'FileCode2', 'Advanced', 4);

    -- Frontend Development
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_fe, 'Frontend Development', 'React', 'Atom', 'Advanced', 1),
    (cat_fe, 'Frontend Development', 'HTML5', 'Layout', 'Advanced', 2),
    (cat_fe, 'Frontend Development', 'CSS3', 'Palette', 'Advanced', 3),
    (cat_fe, 'Frontend Development', 'Bootstrap', 'Boxes', 'Advanced', 4);

    -- Backend Development
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_be, 'Backend Development', 'Django', 'Server', 'Advanced', 1),
    (cat_be, 'Backend Development', 'Node.js', 'Hexagon', 'Intermediate', 2),
    (cat_be, 'Backend Development', 'Express.js', 'Terminal', 'Intermediate', 3);

    -- Databases
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_db, 'Databases', 'MySQL', 'Database', 'Advanced', 1),
    (cat_db, 'Databases', 'MongoDB', 'HardDrive', 'Intermediate', 2);

    -- Data Science
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_ds, 'Data Science', 'NumPy', 'Binary', 'Advanced', 1),
    (cat_ds, 'Data Science', 'Pandas', 'Table', 'Advanced', 2),
    (cat_ds, 'Data Science', 'Matplotlib', 'LineChart', 'Advanced', 3);

    -- Machine Learning & Deep Learning
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_ml, 'Machine Learning & Deep Learning', 'Scikit-learn', 'BrainCircuit', 'Advanced', 1),
    (cat_ml, 'Machine Learning & Deep Learning', 'TensorFlow', 'Network', 'Intermediate', 2),
    (cat_ml, 'Machine Learning & Deep Learning', 'PyTorch', 'Flame', 'Intermediate', 3);

    -- Tools & Platforms
    INSERT INTO skills (category_id, category_name, name, icon_name, proficiency_level, display_order) VALUES
    (cat_tools, 'Tools & Platforms', 'Git', 'GitBranch', 'Advanced', 1),
    (cat_tools, 'Tools & Platforms', 'GitHub', 'Github', 'Advanced', 2);
END $$;

-- 5. Projects
INSERT INTO projects (
    slug,
    title,
    tagline,
    short_description,
    category,
    cover_image_url,
    github_url,
    live_demo_url,
    problem_statement,
    proposed_solution,
    key_features,
    technical_architecture,
    tech_stack,
    implementation_details,
    challenges_faced,
    outcomes_achieved,
    is_featured,
    is_published,
    display_order
) VALUES
(
    'alumni-connect',
    'Alumni Connect',
    'Bridging university graduates and students through interactive networking',
    'A comprehensive networking platform designed to connect university alumni with current students for mentorship, career guidance, and collaborative opportunities.',
    'Full Stack Web',
    '/images/projects/alumni-connect.jpg',
    'https://github.com/Hadassah627',
    '',
    'Students often face challenges connecting with alumni who have industry experience, leading to a gap in mentorship and professional guidance.',
    'Built an interactive portal with secure authentication, direct messaging, alumni directories, event scheduling, and job postings.',
    'Secure Role-Based Auth, Searchable Alumni Directory by Industry & Graduation Year, Mentorship Request Pipeline, Discussion Forums.',
    'Client-Server Architecture with RESTful API endpoints, relational database persistence, and session management.',
    ARRAY['Django', 'Python', 'React', 'MySQL', 'Bootstrap'],
    'Implemented modular Django apps handling profiles, communication, and event broadcasting with efficient ORM queries.',
    'Managing real-time messaging latency and role-specific permissions across student and alumni tiers.',
    'Fostered active networking engagement and established a scalable foundation for university mentorship programs.',
    true,
    true,
    1
),
(
    'symptomscan-ai',
    'SymptomScan AI',
    'Intelligent clinical symptom assessment powered by machine learning',
    'An AI-driven diagnostic assistance application that analyzes user-reported symptoms to predict potential health conditions with predictive confidence scoring.',
    'AI & Healthcare',
    '/images/projects/symptomscan.jpg',
    'https://github.com/Hadassah627',
    '',
    'Delayed diagnosis and lack of primary triage insight can prevent patients from seeking timely, relevant medical attention.',
    'Developed a machine learning classifier trained on clinical symptom vectors to provide preliminary health guidance and risk stratification.',
    'Interactive Symptom Selector, Multi-Class Disease Prediction, Confidence Percentage Reporting, Medical Precautions & Specialist Recommendation.',
    'Flask/Django inference backend serving serialized scikit-learn models, consumed by an intuitive responsive UI.',
    ARRAY['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'JavaScript'],
    'Preprocessed multi-label symptom datasets, handled sparsity with TF-IDF/binary encoding, and tuned Random Forest and Gradient Boosting estimators.',
    'Minimizing false positives and balancing dataset skew across uncommon diseases.',
    'Achieved over 92% cross-validated accuracy across 40+ common medical conditions with instantaneous inference.',
    true,
    true,
    2
),
(
    'road-repair-tracking-system',
    'Road Repair Tracking System',
    'Civic infrastructure monitoring and municipal repair management',
    'A transparent civic technology system enabling citizens to report road hazards and potholes, while municipal authorities track and resolve repair workflows.',
    'Civic Tech & IoT',
    '/images/projects/road-repair.jpg',
    'https://github.com/Hadassah627',
    '',
    'Inefficient citizen reporting and lack of transparency lead to prolonged road hazards and delayed municipal repair responses.',
    'Engineered an end-to-end incident management portal with geolocation tagging, progress stages, and administrative resolution verification.',
    'Citizen Geotagged Complaint Submission, Live Repair Status Tracker (Reported -> In Review -> In Progress -> Resolved), Admin Priority Dispatch Dashboard.',
    'Multi-tiered web application with geolocation APIs, relational transaction logging, and automated status alerts.',
    ARRAY['React', 'Node.js', 'Express.js', 'MySQL', 'CSS3'],
    'Built RESTful API controllers with status update webhooks and automated municipal department categorization.',
    'Validating citizen image uploads and ensuring duplicate geotagged reports are merged efficiently.',
    'Streamlined municipal road inspection workflows and boosted citizen reporting transparency.',
    true,
    true,
    3
),
(
    'pratinithyam-news',
    'Pratinithyam News',
    'High-throughput dynamic digital journalism and regional news portal',
    'A robust digital journalism website delivering real-time news updates, editorial categorization, and responsive reading experiences.',
    'Media & Publishing',
    '/images/projects/pratinithyam.jpg',
    'https://github.com/Hadassah627',
    '',
    'Regional news consumers require fast, mobile-optimized access to categorized current affairs without ad clutter or slow page loads.',
    'Engineered a content management news publishing engine with categorized feeds, editorial workflows, and instant article rendering.',
    'Dynamic Category Filtering (Politics, Tech, Sports, Regional), Editorial Article Publisher, Featured Stories Carousel, Social Share integration.',
    'Server-side rendered content architecture optimized for search engines and high-speed mobile delivery.',
    ARRAY['Django', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    'Created custom Django admin extensions for editorial draft reviews and scheduled article publishing.',
    'Ensuring optimal image compression and sub-second page delivery across constrained mobile networks.',
    'Served thousands of daily reader pageviews with seamless readability and zero downtime.',
    false,
    true,
    4
),
(
    'lifeband-maa',
    'LifeBand MAA',
    'Maternal and infant vital sign health monitoring prototype',
    'An innovative healthcare monitoring initiative aimed at tracking essential maternal and infant health metrics for preventive care alerts.',
    'Healthcare & IoT',
    '/images/projects/lifeband.jpg',
    'https://github.com/Hadassah627',
    '',
    'High-risk maternal stages in remote areas lack continuous, low-cost monitoring for vital metrics like pulse and temperature anomalies.',
    'Conceived a monitoring dashboard integrating sensor telemetry data with automated threshold violation alerts.',
    'Telemetry Data Visualization, Emergency Alert Triggers, Patient Health History Charts, Doctor Notification Dispatch.',
    'IoT telemetry ingestion pipeline linked to a web-based clinical dashboard.',
    ARRAY['Python', 'Flask', 'NumPy', 'Matplotlib', 'JavaScript'],
    'Modeled physiological signal data streams and designed threshold detection logic for maternal health anomalies.',
    'Filtering noisy sensor telemetry and ensuring zero false negatives on critical threshold drops.',
    'Showcased at academic innovation showcases, demonstrating viable low-cost maternal health monitoring.',
    false,
    true,
    5
),
(
    'pack-your-bags-travel',
    'Pack Your Bags – Travel Website',
    'Curated travel discovery, itinerary planning and destination portal',
    'A vibrant travel planning website featuring interactive destination guides, custom itinerary builders, and travel booking inquiries.',
    'Web Application',
    '/images/projects/travel.jpg',
    'https://github.com/Hadassah627',
    '',
    'Travelers struggle with scattered destination information and disjointed itinerary planning experiences.',
    'Created an all-in-one destination portal showcasing travel packages, interactive location maps, and trip planning checklists.',
    'Destination Catalog with Filterable Activities, Interactive Itinerary Planner, Travel Inquiry Booking System, Responsive Image Galleries.',
    'Modular frontend architecture with component-based UI and clean client-side routing.',
    ARRAY['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    'Built responsive grid layouts with custom CSS micro-interactions and smooth scroll transitions.',
    'Cross-browser rendering compatibility and fluid responsiveness on tablets and mobile screens.',
    'Delivered an engaging, highly rated visual discovery experience for travel enthusiasts.',
    false,
    true,
    6
),
(
    'python-billing-system',
    'Python Billing System',
    'Automated retail point-of-sale invoicing and inventory management',
    'A desktop and terminal-ready commercial billing software designed for retail stores to calculate taxes, print receipts, and track transactions.',
    'Enterprise Software',
    '/images/projects/billing.jpg',
    'https://github.com/Hadassah627',
    '',
    'Small retail businesses need reliable, offline-ready billing software without recurring subscription costs or complex setups.',
    'Developed a reliable Python billing engine with item catalog management, automated discount and tax calculations, and formatted invoice generation.',
    'Instant Bill Calculation, Automated Tax/GST Breakdown, Invoice Export to Text & PDF, Inventory Stock Decrement.',
    'Event-driven desktop application architecture with persistent flat-file or relational storage.',
    ARRAY['Python', 'MySQL', 'Tkinter'],
    'Implemented robust transaction handlers ensuring atomic invoice generation and accurate currency arithmetic.',
    'Ensuring fault tolerance against improper numerical input and preventing invoice serial numbering collisions.',
    'Automated checkout times by 65% in prototype retail store testing with 100% calculation accuracy.',
    false,
    true,
    7
);

-- 6. Experience
INSERT INTO experience (
    organization,
    job_title,
    employment_type,
    location,
    start_date,
    end_date,
    is_current,
    description,
    responsibilities,
    skills_used,
    proof_link,
    display_order
) VALUES (
    'InternLearn',
    'Data Science Intern',
    'Internship',
    'Remote',
    '2024',
    '2024',
    false,
    'Conducted comprehensive data analysis, feature engineering, and statistical modeling on real-world datasets using modern scientific Python stacks.',
    ARRAY[
        'Cleaned, transformed, and imputed missing values across large tabular datasets using Pandas and NumPy.',
        'Engineered predictive regression and classification pipelines using Scikit-learn with rigorous cross-validation.',
        'Generated interactive visual dashboards and statistical distribution charts using Matplotlib and Seaborn.',
        'Documented reproducible analytical findings and presented data-driven insights to senior technical mentors.'
    ],
    ARRAY['Python', 'Data Science', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    '',
    1
);

-- 7. Education
INSERT INTO education (
    institution,
    degree,
    department,
    start_year,
    end_year,
    grade_info,
    relevant_coursework,
    achievements,
    display_order
) VALUES (
    'Rajiv Gandhi University of Knowledge Technologies (RGUKT), RK Valley',
    'Bachelor of Technology (B.Tech)',
    'Computer Science and Engineering',
    '2023',
    '2027 (Expected)',
    'Pursuing with High Distinction',
    ARRAY[
        'Data Structures & Algorithms',
        'Object-Oriented Programming (Java/Python)',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'Machine Learning & Artificial Intelligence',
        'Software Engineering'
    ],
    'Active participant in engineering coding hackathons, technical clubs, and peer technical mentorship initiatives.',
    1
);

-- 8. Social Links
INSERT INTO social_links (platform, url, icon_name, display_order, is_active) VALUES
('GitHub', 'https://github.com/Hadassah627', 'Github', 1, true),
('LinkedIn', 'https://linkedin.com/in/hadassah-kiran', 'Linkedin', 2, true),
('Email', 'mailto:hadassahkiran627@gmail.com', 'Mail', 3, true);

-- 9. Website Settings
INSERT INTO website_settings (
    site_name,
    site_logo_text,
    default_theme,
    primary_accent_color,
    secondary_accent_color,
    primary_bg_color,
    secondary_bg_color,
    font_family,
    footer_text,
    copyright_text
) VALUES (
    'Pulimi Hadassah Kiran | Premium Portfolio',
    'HK',
    'dark',
    '#8B5CF6',
    '#60A5FA',
    '#101114',
    '#181A20',
    'Inter',
    'Designed & engineered with architectural precision.',
    '© 2026 Pulimi Hadassah Kiran. All rights reserved.'
) ON CONFLICT DO NOTHING;

-- 10. SEO Settings
INSERT INTO seo_settings (
    meta_title,
    meta_description,
    keywords,
    canonical_url
) VALUES (
    'Pulimi Hadassah Kiran — Software Developer & CS Engineer',
    'Official portfolio of Pulimi Hadassah Kiran. Computer Science student at RGUKT RK Valley specializing in modern full-stack web systems, AI, and software craftsmanship.',
    ARRAY['Pulimi Hadassah Kiran', 'Hadassah Kiran', 'Software Developer', 'RGUKT RK Valley', 'Full Stack', 'Machine Learning', 'Next.js'],
    'https://hadassahkiran.dev'
) ON CONFLICT DO NOTHING;
