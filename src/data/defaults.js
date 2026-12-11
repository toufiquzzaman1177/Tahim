// তাহিমের আসল তথ্যের ওপর ভিত্তি করে নির্ভুল ও মজার ডিফল্ট কনটেন্ট।
// কোনো ভুয়া অর্জন বা কাল্পনিক যোগ্যতা যোগ করা হয়নি।

export const DEFAULT_PROFILE = {
  id: 'default-profile',
  name: 'তাহিম',
  class_name: '৩য় শ্রেণি',
  school: 'পাবনা জিলা স্কুল',
  location: 'Bansherbada, ঈশ্বরদী, পাবনা',
  tagline: '৩য় শ্রেণির ছাত্র। ভবিষ্যতের সিইও। আপাতত ফুলটাইম ফাঁকিবাজ! 😎📚',
  hero_intro:
    'আমার নিজের দুনিয়ায় স্বাগতম! সকালবেলা স্কুল পালানোর ফন্দি আঁটা, লাস্ট বেঞ্চে বসে টিফিনের অপেক্ষা করা আর হোমওয়ার্ক ছাড়াই দুনিয়া জয় করার বড় স্বপ্নের মাঝেও আমি এই ওয়েবসাইটটা চালাচ্ছি।',
  about_description:
    'আমি বড় স্বপ্ন দেখা একজন ছাত্র, বই খুললেই চোখে ঘুম আসে, আর পড়া বাদ দিয়ে ছোটখাটো সব বিষয়কে বিশাল অ্যাডভেঞ্চার বানিয়ে ফেলার বিশেষ প্রতিভা আছে!',
  closing_message:
    'আমার ওয়েবসাইটে আসার জন্য অনেক ধন্যবাদ! মেসেজ পাঠিয়ে রাখো — খেলা শেষ করে, নাস্তা খেয়ে আর পড়ার ভান করেই উত্তর দেব। 😄',
  avatar_url: '/images/tahim-boss.jpg',
  avatar_path: null,
}

export const DEFAULT_FUN_CONTENTS = [
  {
    id: 'fun-1',
    label: 'সবচেয়ে বড় অর্জন 🏆',
    content: 'আমার সবচেয়ে বড় অর্জন: আজও হোমওয়ার্ক না করেই বেঁচে থাকা!',
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'fun-2',
    label: 'বর্তমান পদবি 💼',
    content: 'বর্তমান পদবি: নিজের কল্পনার দুনিয়ার সিইও (পড়াশোনা বিভাগ: ছুটি)।',
    is_published: true,
    sort_order: 2,
  },
  {
    id: 'fun-3',
    label: 'ভবিষ্যৎ পরিকল্পনা 🚀',
    content: 'ভবিষ্যৎ পরিকল্পনা: হোমওয়ার্ক শেষ হওয়ার আগেই বড়লোক ও সফল হয়ে যাওয়া!',
    is_published: true,
    sort_order: 3,
  },
  {
    id: 'fun-4',
    label: 'দৈনন্দিন ফাঁকিবাজি 😴',
    content: 'বিশেষ কৌশল: বইয়ের দিকে তাকিয়ে গভীর চিন্তা করার ভান করে আসলে বিস্কুটের হিসাব করা।',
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
    description: 'আম্মু পড়া জিজ্ঞেস করলে যে মুখটা করি।',
    sort_order: 1,
  },
  {
    id: 'cat-funny',
    name: 'ফাঁকিবাজি মোড 😜',
    slug: 'funny-mode',
    description: 'হোমওয়ার্ক না থাকার খুশিতে তোলা ছবি।',
    sort_order: 2,
  },
]

export const DEFAULT_IMAGES = [
  {
    id: 'img-funny-1',
    title: 'হোমওয়ার্ক ছাড়াই ছুটি পাওয়ার আনন্দ! 😜',
    description:
      'টিচার যখন বলে আজকে কোনো হোমওয়ার্ক নেই — সাথে সাথেই আমার অফিশিয়াল বিজয়ের পোজ!',
    image_url: '/images/tahim-funny.jpg',
    category_id: 'cat-funny',
    category: { id: 'cat-funny', name: 'ফাঁকিবাজি মোড 😜', slug: 'funny-mode' },
    is_published: true,
  },
  {
    id: 'img-boss-1',
    title: 'আম্মু যখন বলে — বই নিয়ে বসো! 😎',
    description:
      'একদম ভদ্র আর মনোযোগী ছাত্রের মতো তাকিয়ে আছি, কিন্তু মাথায় ঘুরছে খেলার প্ল্যান!',
    image_url: '/images/tahim-boss.jpg',
    category_id: 'cat-boss',
    category: { id: 'cat-boss', name: 'সিরিয়াস সিইও মোড 😎', slug: 'boss-mode' },
    is_published: true,
  },
]

export const DEFAULT_SOCIAL_LINKS = []
