-- ============================================================================
-- Tahim Personal Portfolio - Complete Supabase PostgreSQL Schema, RLS & Storage
-- Run this entire script in your Supabase SQL Editor (Dashboard -> SQL Editor).
-- ============================================================================

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Shared trigger function for updated_at timestamps
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 3. Admins table (ties to Supabase Auth users; no public registration)
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'Portfolio Admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function to verify if current authenticated user is an authorized admin.
-- SECURITY DEFINER prevents RLS recursion when querying public.admins.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admins
    WHERE id = auth.uid()
  );
$$;

-- 4. Profile table (single-row portfolio profile)
CREATE TABLE IF NOT EXISTS public.profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Tahim',
  class_name TEXT NOT NULL DEFAULT '3',
  school TEXT NOT NULL DEFAULT 'Pabna Zila School',
  location TEXT NOT NULL DEFAULT 'Bansherada, Ishwardi, Pabna',
  tagline TEXT NOT NULL DEFAULT 'Class 3 Student. Future CEO. Currently Busy Avoiding Homework.',
  hero_intro TEXT NOT NULL DEFAULT 'Welcome to my official corner of the internet. Between surviving school mornings, negotiating extra playtime, and inventing grand plans, I still find time to run this website.',
  about_description TEXT NOT NULL DEFAULT 'I''m a student with big dreams, a curious mind, and a special talent for turning small problems into big adventures.',
  closing_message TEXT NOT NULL DEFAULT 'Thanks for visiting my portfolio! Send a note anytime — I reply right after finishing my snacks and pretending to finish my homework.',
  avatar_url TEXT,
  avatar_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_profile_updated_at ON public.profile;
CREATE TRIGGER trg_profile_updated_at
  BEFORE UPDATE ON public.profile
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Categories table (gallery categories)
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_sort_order ON public.categories(sort_order, name);

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Portfolio Images table
CREATE TABLE IF NOT EXISTS public.portfolio_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_portfolio_images_category_id ON public.portfolio_images(category_id);
CREATE INDEX IF NOT EXISTS idx_portfolio_images_published_sort ON public.portfolio_images(is_published, sort_order, created_at DESC);

DROP TRIGGER IF EXISTS trg_portfolio_images_updated_at ON public.portfolio_images;
CREATE TRIGGER trg_portfolio_images_updated_at
  BEFORE UPDATE ON public.portfolio_images
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. Achievements table (starts empty; admin manages real entries only)
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  achieved_date TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_achievements_published_sort ON public.achievements(is_published, sort_order, created_at DESC);

DROP TRIGGER IF EXISTS trg_achievements_updated_at ON public.achievements;
CREATE TRIGGER trg_achievements_updated_at
  BEFORE UPDATE ON public.achievements
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Fun Corner contents table
CREATE TABLE IF NOT EXISTS public.fun_contents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  content TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fun_contents_published_sort ON public.fun_contents(is_published, sort_order, created_at ASC);

DROP TRIGGER IF EXISTS trg_fun_contents_updated_at ON public.fun_contents;
CREATE TRIGGER trg_fun_contents_updated_at
  BEFORE UPDATE ON public.fun_contents
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. Social Links table
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_social_links_published_sort ON public.social_links(is_published, sort_order, created_at ASC);

DROP TRIGGER IF EXISTS trg_social_links_updated_at ON public.social_links;
CREATE TRIGGER trg_social_links_updated_at
  BEFORE UPDATE ON public.social_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. Contact Messages table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL CHECK (char_length(trim(sender_name)) BETWEEN 2 AND 100),
  sender_email TEXT NOT NULL CHECK (char_length(trim(sender_email)) BETWEEN 5 AND 160),
  subject TEXT CHECK (subject IS NULL OR char_length(subject) <= 150),
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 5 AND 2000),
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON public.contact_messages(created_at DESC);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fun_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- admins: user can only verify their own admin record
DROP POLICY IF EXISTS "Admins can read own record" ON public.admins;
CREATE POLICY "Admins can read own record"
  ON public.admins FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- profile: public read; admin write
DROP POLICY IF EXISTS "Public can read profile" ON public.profile;
CREATE POLICY "Public can read profile"
  ON public.profile FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can manage profile" ON public.profile;
CREATE POLICY "Admins can manage profile"
  ON public.profile FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- categories: public read; admin write
DROP POLICY IF EXISTS "Public can read categories" ON public.categories;
CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can manage categories" ON public.categories;
CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- portfolio_images: public reads published; admin manages all
DROP POLICY IF EXISTS "Public can read published images" ON public.portfolio_images;
CREATE POLICY "Public can read published images"
  ON public.portfolio_images FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert images" ON public.portfolio_images;
CREATE POLICY "Admins can insert images"
  ON public.portfolio_images FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update images" ON public.portfolio_images;
CREATE POLICY "Admins can update images"
  ON public.portfolio_images FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete images" ON public.portfolio_images;
CREATE POLICY "Admins can delete images"
  ON public.portfolio_images FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- achievements: public reads published; admin manages all
DROP POLICY IF EXISTS "Public can read published achievements" ON public.achievements;
CREATE POLICY "Public can read published achievements"
  ON public.achievements FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert achievements" ON public.achievements;
CREATE POLICY "Admins can insert achievements"
  ON public.achievements FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update achievements" ON public.achievements;
CREATE POLICY "Admins can update achievements"
  ON public.achievements FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete achievements" ON public.achievements;
CREATE POLICY "Admins can delete achievements"
  ON public.achievements FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- fun_contents: public reads published; admin manages all
DROP POLICY IF EXISTS "Public can read published fun contents" ON public.fun_contents;
CREATE POLICY "Public can read published fun contents"
  ON public.fun_contents FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert fun contents" ON public.fun_contents;
CREATE POLICY "Admins can insert fun contents"
  ON public.fun_contents FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update fun contents" ON public.fun_contents;
CREATE POLICY "Admins can update fun contents"
  ON public.fun_contents FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete fun contents" ON public.fun_contents;
CREATE POLICY "Admins can delete fun contents"
  ON public.fun_contents FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- social_links: public reads published; admin manages all
DROP POLICY IF EXISTS "Public can read published social links" ON public.social_links;
CREATE POLICY "Public can read published social links"
  ON public.social_links FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins can insert social links" ON public.social_links;
CREATE POLICY "Admins can insert social links"
  ON public.social_links FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update social links" ON public.social_links;
CREATE POLICY "Admins can update social links"
  ON public.social_links FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete social links" ON public.social_links;
CREATE POLICY "Admins can delete social links"
  ON public.social_links FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- contact_messages: public can submit messages; only admins can read/update/delete
DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admins can read contact messages" ON public.contact_messages;
CREATE POLICY "Admins can read contact messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update contact messages" ON public.contact_messages;
CREATE POLICY "Admins can update contact messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
CREATE POLICY "Admins can delete contact messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- Supabase Storage Bucket & Policies (portfolio-media)
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  TRUE,
  5242880, -- 5 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read portfolio media" ON storage.objects;
CREATE POLICY "Public read portfolio media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Admins can upload portfolio media" ON storage.objects;
CREATE POLICY "Admins can upload portfolio media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update portfolio media" ON storage.objects;
CREATE POLICY "Admins can update portfolio media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete portfolio media" ON storage.objects;
CREATE POLICY "Admins can delete portfolio media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'portfolio-media' AND public.is_admin());
