// তাহিমের আসল তথ্যের ওপর ভিত্তি করে নির্ভুল ডিফল্ট কনটেন্ট।
// কোনো ভুয়া অর্জন বা কাল্পনিক যোগ্যতা যোগ করা হয়নি।

export const DEFAULT_PROFILE = {
  id: 'default-profile',
  name: 'তাহিম',
  class_name: '৩য় শ্রেণি',
  school: 'পাবনা জিলা স্কুল',
  location: 'Bansherbada, ঈশ্বরদী, পাবনা',
  tagline: '৩য় শ্রেণির ছাত্র। ভবিষ্যতের সিইও। আপাতত হোমওয়ার্ক এড়িয়ে চলতে ব্যস্ত! 😅',
  hero_intro:
    'আমার নিজের ইন্টারনেট দুনিয়ায় স্বাগতম! সকালবেলা ঘুম থেকে উঠে স্কুলে দৌড়ানো, টিফিনের সেরা পরিকল্পনা করা আর বড় বড় স্বপ্নের মাঝেও আমি এই ওয়েবসাইটটা চালাচ্ছি।',
  about_description:
    'আমি বড় স্বপ্ন দেখা একজন ছাত্র, মাথায় সবসময় কৌতূহল, আর ছোটখাটো সমস্যাকে বড় অ্যাডভেঞ্চারে বানিয়ে ফেলার বিশেষ প্রতিভা আছে!',
  closing_message:
    'আমার ওয়েবসাইটে আসার জন্য অনেক ধন্যবাদ! যেকোনো সময় একটা মেসেজ পাঠাও — নাস্তা শেষ করে আর হোমওয়ার্ক করার ভান করেই উত্তর দেব। 😄',
  avatar_url: '/images/tahim-boss.jpg',
  avatar_path: null,
}

export const DEFAULT_FUN_CONTENTS = [
  {
    id: 'fun-1',
    label: 'সবচেয়ে বড় অর্জন 🏆',
    content: 'আমার সবচেয়ে বড় অর্জন: হোমওয়ার্কের হাত থেকে বেঁচে থাকা!',
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'fun-2',
    label: 'বর্তমান পদবি 💼',
    content: 'বর্তমান পদবি: নিজের কল্পনার দুনিয়ার সিইও।',
    is_published: true,
    sort_order: 2,
  },
  {
    id: 'fun-3',
    label: 'ভবিষ্যৎ পরিকল্পনা 🚀',
    content: 'ভবিষ্যৎ পরিকল্পনা: হোমওয়ার্ক শেষ হওয়ার আগেই সফল হয়ে যাওয়া।',
    is_published: true,
    sort_order: 3,
  },
  {
    id: 'fun-4',
    label: 'দৈনন্দিন কৌশল 🍪',
    content: 'বিশেষ দক্ষতা: বইয়ের দিকে গভীর মনোযোগের ভান করে আসলে বিস্কুটের কথা ভাবা।',
    is_published: true,
    sort_order: 4,
  },
]

// ইচ্ছাকৃতভাবে খালি রাখা হয়েছে: কখনোই ভুয়া পুরস্কার বা সার্টিফিকেট বানানো হবে না।
export const DEFAULT_ACHIEVEMENTS = []

export const DEFAULT_CATEGORIES = [
  {
    id: 'cat-boss',
    name: 'সিরিয়াস সিইও মোড 😎',
    slug: 'boss-mode',
    description: 'গুরুত্বপূর্ণ চিন্তাভাবনার ছবি।',
    sort_order: 1,
  },
  {
    id: 'cat-funny',
    name: 'দুষ্টুমি মোড 😜',
    slug: 'funny-mode',
    description: 'টিফিন ও খেলার সময়ের মজার ছবি।',
    sort_order: 2,
  },
]

export const DEFAULT_IMAGES = [
  {
    id: 'img-funny-1',
    title: 'হোমওয়ার্ক না করেই পালাচ্ছি! 😜',
    description:
      'যখন শুনি আজকে হোমওয়ার্ক নেই — ইটের দেয়ালের সামনেই আমার বিজয়ের হাসি ও দুষ্টুমি পোজ!',
    image_url: '/images/tahim-funny.jpg',
    category_id: 'cat-funny',
    category: { id: 'cat-funny', name: 'দুষ্টুমি মোড 😜', slug: 'funny-mode' },
    is_published: true,
  },
  {
    id: 'img-boss-1',
    title: 'ভবিষ্যতের সিইও চিন্তা মোড 😎',
    description:
      'খুব সিরিয়াস মুখে ভাবছি — আজকে টিফিনের পর ক্রিকেট খেলবো নাকি লুকোচুরি!',
    image_url: '/images/tahim-boss.jpg',
    category_id: 'cat-boss',
    category: { id: 'cat-boss', name: 'সিরিয়াস সিইও মোড 😎', slug: 'boss-mode' },
    is_published: true,
  },
]

export const DEFAULT_SOCIAL_LINKS = []
