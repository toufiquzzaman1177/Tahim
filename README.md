# Tahim — Personal Portfolio Website

A clean, responsive, humorous personal portfolio website for **Tahim** (Class 3, Pabna Zila School, Bansherbada, Ishwardi, Pabna), built with **React**, **Tailwind CSS**, **React Router**, and **Supabase** (Auth, PostgreSQL, Storage), ready for free **Vercel Hobby Plan** deployment.

---

## Features

### Public Portfolio (`/`)
- **Hero Section**: Introduces Tahim with his portrait (uploaded via Admin Dashboard), humorous tagline, quick status card, and *Explore My World* / *Contact Me* actions.
- **About Me**: Displays Tahim's verified profile details (Name, Class, School, Location) and signature humorous bio.
- **My Gallery**: Category-filtered responsive image grid with lazy loading, captions, and a keyboard-accessible Lightbox preview modal.
- **My Achievements**: Dynamic achievement cards managed by the admin, with a respectful, humorous empty state when no achievements have been added yet (zero fabricated awards).
- **Fun Corner**: Dynamic humorous cards with an interactive quote spotlight cycler.
- **Contact Section**: Validated contact form saving messages to Supabase (`contact_messages`), admin-managed social links, and a friendly closing note without exposing private contact details.

### Protected Admin Panel (`/admin/login`, `/admin/dashboard`)
- **Admin Authentication**: Supabase Email/Password sign-in verified against `public.admins` (public registration disabled).
- **Overview**: Portfolio stats and recent visitor messages preview.
- **Profile & Photo**: Upload/replace/remove profile picture in Supabase Storage and edit profile/bio copy.
- **Gallery Manager**: Upload JPG/PNG/WebP images (max 5 MB) with live preview, title, description, category, publish toggle, edit metadata, and automatic Storage file cleanup on delete.
- **Categories, Achievements, Fun Corner & Social Links**: Full CRUD management.
- **Messages Inbox**: Read, mark as read/unread, and delete visitor contact submissions.

---

## Tech Stack

- **Frontend**: React 19, Vite, JavaScript (ES6+), Tailwind CSS v4, React Router, Lucide Icons
- **Backend & Database**: Supabase PostgreSQL + Row Level Security (RLS) + Supabase Auth
- **Storage**: Supabase Storage (`portfolio-media` bucket)
- **Hosting**: Vercel (Free Hobby Plan)

---

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── admin/          # Dashboard tabs & AdminLayout
│   │   ├── common/         # Avatar, EmptyState, SectionHeading
│   │   ├── layout/         # Navbar, Footer, ProtectedRoute
│   │   └── portfolio/      # Hero, About, Gallery, Achievements, FunCorner, Contact
│   ├── context/            # AuthContext, ToastContext
│   ├── data/               # Baseline defaults (no fake achievements)
│   ├── lib/                # supabaseClient, portfolioService, storage, validators
│   ├── pages/              # HomePage, AdminLoginPage, AdminDashboardPage
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── supabase/
│   ├── schema.sql          # Tables, indexes, triggers, RLS policies & Storage bucket
│   └── seed.sql            # Initial profile, categories & Fun Corner seed rows
├── .env.example
├── vercel.json             # SPA rewrites & security headers
└── package.json
```

---

## 1. Supabase Setup Guide

### Step A: Create Project & Run SQL
1. Sign in to [Supabase](https://supabase.com/) and create a new project.
2. Open **SQL Editor** in the Supabase Dashboard.
3. Paste and run the full contents of [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `admins`, `profile`, `categories`, `portfolio_images`, `achievements`, `fun_contents`, `social_links`, and `contact_messages` with UUID PKs, foreign keys, indexes, and `updated_at` triggers.
   - Enables **Row Level Security (RLS)** on every table.
   - Creates the `portfolio-media` public Storage bucket (5 MB limit; JPG, PNG, WebP) with admin-only write/delete policies.
4. Paste and run [`supabase/seed.sql`](supabase/seed.sql) to insert Tahim's baseline profile, default gallery categories, and Fun Corner items (`achievements` remains empty).

### Step B: Disable Public Signup & Create the Admin Account
1. In Supabase Dashboard, go to **Authentication → Providers → Email**.
2. Disable **Allow new users to sign up** (or in **Authentication → Sign In / Up**, turn off public signups) so no unauthorized visitor can register.
3. Go to **Authentication → Users → Add user → Create new user**.
   - Enter the admin email and a strong password, and check **Auto Confirm User**.
4. Copy the newly created user's **UID** from **Authentication → Users**.
5. Run this SQL in **SQL Editor** (replacing the UUID, email, and name):

```sql
INSERT INTO public.admins (id, email, full_name)
VALUES ('PASTE-AUTH-USER-UUID-HERE', 'admin@example.com', 'Tahim Admin');
```

> **Security Note:** Never expose the Supabase `service_role` key in frontend code or `VITE_` variables. The frontend only uses the public `anon` key, and all authorization is enforced by Supabase Auth + RLS policies.

---

## 2. Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Supabase **Project URL** and **Anon Public Key** (from **Supabase Dashboard → Project Settings → API**):
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-public-key
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Build for production locally:
   ```bash
   npm run build
   ```

---

## 3. GitHub & Free Vercel Deployment Guide

### Step A: Push to GitHub
```bash
git init
git add .
git commit -m "Initial Tahim portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tahim-portfolio.git
git push -u origin main
```

### Step B: Deploy to Vercel (Free Hobby Plan)
1. Go to [Vercel](https://vercel.com/) and sign in with your GitHub account.
2. Click **Add New → Project** and import your `tahim-portfolio` repository.
3. Vercel automatically reads [`vercel.json`](vercel.json):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase Anon Public Key
5. Click **Deploy**.
6. Once deployed, copy your live `https://your-site.vercel.app` URL and add it in **Supabase Dashboard → Authentication → URL Configuration → Site URL** and **Redirect URLs**.
