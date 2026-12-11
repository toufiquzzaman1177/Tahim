import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CATEGORIES,
  DEFAULT_FUN_CONTENTS,
  DEFAULT_IMAGES,
  DEFAULT_PROFILE,
  DEFAULT_SOCIAL_LINKS,
} from '../data/defaults'
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from './supabaseConfig'

const PUBLIC_CACHE_KEY = 'tahim-public-portfolio-v1'
const REQUEST_TIMEOUT_MS = 5500

export function getCachedPublicPortfolioData() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(PUBLIC_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) return null
    return parsed
  } catch {
    return null
  }
}

function saveCachedPublicPortfolioData(payload) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(PUBLIC_CACHE_KEY, JSON.stringify(payload))
  } catch {
    // ignore quota errors
  }
}

async function fetchRest(path, signal) {
  const res = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    method: 'GET',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      Accept: 'application/json',
    },
    signal,
  })
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

/**
 * Lightweight public fetch (zero @supabase/supabase-js overhead on `/`).
 * Uses a fast 5.5s timeout and caches the response in localStorage for instant idle-return loads.
 */
export async function fetchPublicPortfolioDataFast() {
  if (!isSupabaseConfigured) {
    return {
      profile: DEFAULT_PROFILE,
      categories: DEFAULT_CATEGORIES,
      images: DEFAULT_IMAGES,
      achievements: DEFAULT_ACHIEVEMENTS,
      funContents: DEFAULT_FUN_CONTENTS,
      socialLinks: DEFAULT_SOCIAL_LINKS,
      fromDatabase: false,
    }
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const [profiles, categories, images, achievements, funContents, socialLinks] =
      await Promise.all([
        fetchRest('profile?select=*&limit=1', controller.signal),
        fetchRest('categories?select=*&order=sort_order.asc,name.asc', controller.signal),
        fetchRest(
          'portfolio_images?select=*,category:categories(id,name,slug)&is_published=eq.true&order=sort_order.asc,created_at.desc',
          controller.signal
        ),
        fetchRest(
          'achievements?select=*&is_published=eq.true&order=sort_order.asc,created_at.desc',
          controller.signal
        ),
        fetchRest(
          'fun_contents?select=*&is_published=eq.true&order=sort_order.asc,created_at.asc',
          controller.signal
        ),
        fetchRest(
          'social_links?select=*&is_published=eq.true&order=sort_order.asc,created_at.asc',
          controller.signal
        ),
      ])

    const dbProfile = profiles?.[0] || null
    const mergedProfile = dbProfile
      ? {
          ...DEFAULT_PROFILE,
          ...dbProfile,
          avatar_url: dbProfile.avatar_url || DEFAULT_PROFILE.avatar_url,
        }
      : DEFAULT_PROFILE

    const hasDbImages = Boolean(images?.length)

    const result = {
      profile: mergedProfile,
      categories: hasDbImages ? categories || [] : DEFAULT_CATEGORIES,
      images: hasDbImages ? images : DEFAULT_IMAGES,
      achievements: achievements || [],
      funContents: funContents?.length ? funContents : DEFAULT_FUN_CONTENTS,
      socialLinks: socialLinks || [],
      fromDatabase: true,
    }

    saveCachedPublicPortfolioData(result)
    return result
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function submitContactMessageFast(payload) {
  if (!isSupabaseConfigured) {
    throw new Error('এই মুহূর্তে মেসেজ পাঠানো যাচ্ছে না।')
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 8000)

  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!res.ok) {
      let msg = 'বার্তা পাঠানো যায়নি। দয়া করে আবার চেষ্টা করুন।'
      try {
        const errBody = await res.json()
        if (errBody?.message) msg = errBody.message
      } catch {
        // ignore JSON parse failure
      }
      throw new Error(msg)
    }
  } finally {
    clearTimeout(timeoutId)
  }
}
