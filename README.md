# Pulimi Hadassah Kiran — Premium Portfolio & Private Admin CMS

> Production-ready personal brand portfolio and autonomous private admin content management system (CMS) engineered with Next.js 16 (App Router), TypeScript, Tailwind CSS, and Supabase PostgreSQL with Row Level Security (RLS).

---

## 🌟 Architecture & Features

### 1. Public Portfolio
- **Visual Design Identity:** Minimalist dark mode with deep charcoal (`#101114`), electric violet (`#8B5CF6`) and soft blue (`#60A5FA`) accents, subtle glassmorphism, responsive Bento-grid layouts, and elegant micro-interactions.
- **Sticky Dynamic Navigation:** Logo initials, smooth section jumping, responsive mobile drawer menu, light/dark theme toggle, and live resume download.
- **Hero Section:** Animated introduction headline, live availability status, profile designation, verified social channels, and dual call-to-actions.
- **Editorial About Me:** Split Bento-grid highlighting academic foundation at RGUKT RK Valley, technical focus, career horizon, and verified statistics.
- **Categorized Skills Matrix:** Filterable categories (Programming Languages, Frontend, Backend, Databases, Data Science, Machine Learning & Deep Learning, Tools & Platforms) with proficiency levels and technology icons.
- **Featured Projects & Dedicated Architecture Pages:** Dynamic slug routes (`/projects/[slug]`) featuring problem statements, proposed solutions, architecture breakdowns, technology tags, GitHub repositories, and live demo links.
- **Career Timeline:** Vertical timeline tracking experience entries, responsibilities, and skill tags.
- **Academic Pedigree:** Cards highlighting B.Tech Computer Science & Engineering degree details, coursework, and honors.
- **Interactive Contact Section:** Server-validated contact form with database storage, spam protection, and real-time status feedback.

---

### 2. Private Admin Dashboard (`/admin`)
- **Restricted Access:** Dedicated private route (`/admin`) guarded by authentication and server-side validation.
- **Overview Analytics:** Live counts of published projects, active skills, certifications, experience entries, and unread inquiries directly from the database.
- **Management Modules:**
  1. `Overview`: Real database statistics and recent message stream.
  2. `Profile Identity`: Manage full name, designation, bios, location, and contact email.
  3. `Hero Section`: Update greetings, badge text, animated statements, button labels, and link destinations.
  4. `Projects Management`: Full CRUD (Create, Read, Update, Delete), cover image linking, slug generation, rich problem/solution case studies, and featured toggles.
  5. `Skills Management`: Add, categorize, assign proficiency levels, and delete technical skills.
  6. `Resume Management`: Upload/link resume PDFs and toggle public download visibility.
  7. `Contact Messages Inbox`: Read messages, mark as read/unread, delete, and reply directly via email.
  8. `Website Appearance`: Accent color picker, light/dark default mode, brand title, and section visibility toggles.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested with Node.js 24)
- npm or pnpm
- Supabase account (free tier works great)

### Installation

1. Clone or open the repository:
   ```bash
   cd D:\MY_PORTFOLIO
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Add your Supabase API credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key-here
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. Database Setup & Supabase Migration:
   - Go to your Supabase Project Dashboard -> **SQL Editor**.
   - Run the contents of `supabase/schema.sql` to generate all 17 tables, foreign keys, indexes, and Row-Level Security (RLS) policies.
   - Run the contents of `supabase/seed.sql` to populate initial verified data for Pulimi Hadassah Kiran.

5. Start the Development Server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Private Admin Login Credentials

Access the administration portal at:
```
http://localhost:3000/admin/login
```
- **Admin Email:** `hadassahkiran627@gmail.com`
- **Initial Password:** Enter your secure password configured in Supabase Auth (or test locally with your admin account).

---

## 🚢 Deployment Instructions

### Deploy to Vercel
1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Set the Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your custom domain or vercel.app domain)
4. Deploy! Next.js App Router will automatically build and optimize all static and dynamic routes.
