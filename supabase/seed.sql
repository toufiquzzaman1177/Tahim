-- ============================================================================
-- Tahim Personal Portfolio - Initial Seed Data
-- Run AFTER schema.sql in Supabase SQL Editor.
-- Note: Achievements table is intentionally left empty (no fake achievements).
-- ============================================================================

-- 1. Seed Profile (only if empty)
INSERT INTO public.profile (
  name,
  class_name,
  school,
  location,
  tagline,
  hero_intro,
  about_description,
  closing_message
)
SELECT
  'Tahim',
  '3',
  'Pabna Zila School',
  'Bansherada, Ishwardi, Pabna',
  'Class 3 Student. Future CEO. Currently Busy Avoiding Homework.',
  'Welcome to my official corner of the internet. Between surviving school mornings, negotiating extra playtime, and inventing grand plans, I still find time to run this website.',
  'I''m a student with big dreams, a curious mind, and a special talent for turning small problems into big adventures.',
  'Thanks for visiting my portfolio! Send a note anytime — I reply right after finishing my snacks and pretending to finish my homework.'
WHERE NOT EXISTS (SELECT 1 FROM public.profile);

-- 2. Seed Gallery Categories
INSERT INTO public.categories (name, slug, description, sort_order)
VALUES
  ('School Adventures', 'school-adventures', 'Moments from school days, tiffin breaks, and big classroom ideas.', 1),
  ('Creative Corner', 'creative-corner', 'Drawings, doodles, and things made instead of doing homework.', 2),
  ('Everyday Moments', 'everyday-moments', 'Life around Bansherada, Ishwardi, and weekend adventures.', 3)
ON CONFLICT (slug) DO NOTHING;

-- 3. Seed Fun Corner Items (only if empty)
INSERT INTO public.fun_contents (label, content, is_published, sort_order)
SELECT v.label, v.content, TRUE, v.sort_order
FROM (
  VALUES
    ('Biggest Achievement', 'My biggest achievement: Surviving homework!', 1),
    ('Current Position', 'Current position: CEO of My Own Imagination.', 2),
    ('Future Plan', 'Future plan: Become successful before my homework finishes.', 3),
    ('Daily Strategy', 'Special skill: Looking deeply thoughtful while actually thinking about snacks.', 4)
) AS v(label, content, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.fun_contents);

-- ============================================================================
-- IMPORTANT: Register Your Admin User
-- 1. Go to Supabase Dashboard -> Authentication -> Users -> "Add user"
--    (Disable "Allow new users to sign up" in Authentication -> Providers -> Email
--     so no public registration is possible).
-- 2. Copy the User UID from Authentication -> Users, then run:
--
--    INSERT INTO public.admins (id, email, full_name)
--    VALUES ('PASTE-AUTH-USER-UUID-HERE', 'admin@example.com', 'Tahim Admin');
--
-- ============================================================================
