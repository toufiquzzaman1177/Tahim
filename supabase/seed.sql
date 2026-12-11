-- ============================================================================
-- তাহিম পোর্টফোলিও - প্রাথমিক বাংলা ডেটা (Seed Data)
-- schema.sql চালানোর পর Supabase SQL Editor-এ এটি চালান।
-- নোট: achievements টেবিল ইচ্ছাকৃতভাবে ফাঁকা রাখা হয়েছে (কোনো ভুয়া অর্জন নেই)।
-- ============================================================================

-- ১. প্রোফাইল ডেটা (টেবিল ফাঁকা থাকলে যোগ হবে)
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
  'তাহিম',
  '৩য় শ্রেণি',
  'পাবনা জিলা স্কুল',
  'Bansherbada, ঈশ্বরদী, পাবনা',
  '৩য় শ্রেণির ছাত্র। ভবিষ্যতের সিইও। আপাতত ফুলটাইম ফাঁকিবাজ! 😎📚',
  'আমার নিজের দুনিয়ায় স্বাগতম! সকালবেলা স্কুল পালানোর ফন্দি আঁটা, লাস্ট বেঞ্চে বসে টিফিনের অপেক্ষা করা আর হোমওয়ার্ক ছাড়াই দুনিয়া জয় করার বড় স্বপ্নের মাঝেও আমি এই ওয়েবসাইটটা চালাচ্ছি।',
  'আমি বড় স্বপ্ন দেখা একজন ছাত্র, বই খুললেই চোখে ঘুম আসে, আর পড়া বাদ দিয়ে ছোটখাটো সব বিষয়কে বিশাল অ্যাডভেঞ্চার বানিয়ে ফেলার বিশেষ প্রতিভা আছে!',
  'আমার ওয়েবসাইটে আসার জন্য অনেক ধন্যবাদ! মেসেজ পাঠিয়ে রাখো — খেলা শেষ করে, নাস্তা খেয়ে আর পড়ার ভান করেই উত্তর দেব। 😄'
WHERE NOT EXISTS (SELECT 1 FROM public.profile);

-- ২. গ্যালারি ক্যাটাগরি
INSERT INTO public.categories (name, slug, description, sort_order)
VALUES
  ('স্কুলের গল্প', 'school-adventures', 'স্কুল, টিফিন ব্রেক আর ক্লাসরুমের মজার সব মুহূর্ত।', 1),
  ('ক্রিয়েটিভ কর্নার', 'creative-corner', 'হোমওয়ার্ক বাদ দিয়ে বানানো আঁকাআঁকি আর নানা কাণ্ডকীর্তি।', 2),
  ('প্রতিদিনের মুহূর্ত', 'everyday-moments', 'Bansherbada, ঈশ্বরদী ও ছুটির দিনের মজার ছবি।', 3)
ON CONFLICT (slug) DO NOTHING;

-- ৩. মজার কর্নার (Fun Corner)
INSERT INTO public.fun_contents (label, content, is_published, sort_order)
SELECT v.label, v.content, TRUE, v.sort_order
FROM (
  VALUES
    ('সবচেয়ে বড় অর্জন 🏆', 'আমার সবচেয়ে বড় অর্জন: হোমওয়ার্কের হাত থেকে বেঁচে থাকা!', 1),
    ('বর্তমান পদবি 💼', 'বর্তমান পদবি: নিজের কল্পনার দুনিয়ার সিইও।', 2),
    ('ভবিষ্যৎ পরিকল্পনা 🚀', 'ভবিষ্যৎ পরিকল্পনা: হোমওয়ার্ক শেষ হওয়ার আগেই সফল হয়ে যাওয়া।', 3),
    ('দৈনন্দিন কৌশল 🍪', 'বিশেষ দক্ষতা: বইয়ের দিকে গভীর মনোযোগের ভান করে আসলে বিস্কুটের কথা ভাবা।', 4)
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
