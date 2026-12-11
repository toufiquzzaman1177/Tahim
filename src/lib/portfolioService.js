import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CATEGORIES,
  DEFAULT_FUN_CONTENTS,
  DEFAULT_IMAGES,
  DEFAULT_PROFILE,
  DEFAULT_SOCIAL_LINKS,
} from '../data/defaults'
import { deletePortfolioStorageFile } from './storage'
import { isSupabaseConfigured, supabase } from './supabaseClient'

function requireSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase সেটআপ করা নেই। VITE_SUPABASE_URL এবং VITE_SUPABASE_ANON_KEY যোগ করুন।'
    )
  }
  return supabase
}

/**
 * Fetches all published data for the public portfolio page.
 * Falls back gracefully to authentic non-fabricated defaults if Supabase is not configured yet.
 */
export async function fetchPublicPortfolioData() {
  if (!isSupabaseConfigured || !supabase) {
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

  const [profileRes, categoriesRes, imagesRes, achievementsRes, funRes, socialRes] =
    await Promise.all([
      supabase.from('profile').select('*').limit(1).maybeSingle(),
      supabase.from('categories').select('*').order('sort_order', { ascending: true }).order('name'),
      supabase
        .from('portfolio_images')
        .select('*, category:categories(id, name, slug)')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('achievements')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('fun_contents')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('social_links')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
    ])

  const firstError =
    profileRes.error ||
    categoriesRes.error ||
    imagesRes.error ||
    achievementsRes.error ||
    funRes.error ||
    socialRes.error

  if (firstError) {
    throw new Error(firstError.message || 'Unable to load portfolio data.')
  }

  const dbProfile = profileRes.data
  const mergedProfile = dbProfile
    ? {
        ...DEFAULT_PROFILE,
        ...dbProfile,
        avatar_url: dbProfile.avatar_url || DEFAULT_PROFILE.avatar_url,
      }
    : DEFAULT_PROFILE

  const hasDbImages = Boolean(imagesRes.data?.length)

  return {
    profile: mergedProfile,
    categories: hasDbImages ? categoriesRes.data || [] : DEFAULT_CATEGORIES,
    images: hasDbImages ? imagesRes.data : DEFAULT_IMAGES,
    achievements: achievementsRes.data || [],
    funContents: funRes.data?.length ? funRes.data : DEFAULT_FUN_CONTENTS,
    socialLinks: socialRes.data || [],
    fromDatabase: true,
  }
}

export async function submitContactMessage(payload) {
  const client = requireSupabase()
  const { error } = await client.from('contact_messages').insert([payload])
  if (error) {
    throw new Error(error.message || 'বার্তা পাঠানো যায়নি। দয়া করে আবার চেষ্টা করুন।')
  }
}

/**
 * Fetches full dataset (including unpublished items & messages) for the Admin Dashboard.
 */
export async function fetchAdminPortfolioData() {
  const client = requireSupabase()

  const [profileRes, categoriesRes, imagesRes, achievementsRes, funRes, socialRes, messagesRes] =
    await Promise.all([
      client.from('profile').select('*').limit(1).maybeSingle(),
      client.from('categories').select('*').order('sort_order', { ascending: true }).order('name'),
      client
        .from('portfolio_images')
        .select('*, category:categories(id, name, slug)')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      client
        .from('achievements')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      client
        .from('fun_contents')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      client
        .from('social_links')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      client.from('contact_messages').select('*').order('created_at', { ascending: false }),
    ])

  const firstError =
    profileRes.error ||
    categoriesRes.error ||
    imagesRes.error ||
    achievementsRes.error ||
    funRes.error ||
    socialRes.error ||
    messagesRes.error

  if (firstError) {
    throw new Error(firstError.message || 'Failed to load dashboard data.')
  }

  return {
    profile: profileRes.data || null,
    categories: categoriesRes.data || [],
    images: imagesRes.data || [],
    achievements: achievementsRes.data || [],
    funContents: funRes.data || [],
    socialLinks: socialRes.data || [],
    messages: messagesRes.data || [],
  }
}

export async function saveProfile(profileId, updates) {
  const client = requireSupabase()
  if (profileId && profileId !== 'default-profile') {
    const { data, error } = await client
      .from('profile')
      .update(updates)
      .eq('id', profileId)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  }
  const { data, error } = await client.from('profile').insert([updates]).select().single()
  if (error) throw new Error(error.message)
  return data
}

// Categories CRUD
export async function createCategory(payload) {
  const client = requireSupabase()
  const { data, error } = await client.from('categories').insert([payload]).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateCategory(id, payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('categories')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteCategory(id) {
  const client = requireSupabase()
  const { error } = await client.from('categories').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// Portfolio Images CRUD
export async function createPortfolioImage(payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('portfolio_images')
    .insert([payload])
    .select('*, category:categories(id, name, slug)')
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function updatePortfolioImage(id, payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('portfolio_images')
    .update(payload)
    .eq('id', id)
    .select('*, category:categories(id, name, slug)')
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deletePortfolioImage(image) {
  const client = requireSupabase()
  const { error } = await client.from('portfolio_images').delete().eq('id', image.id)
  if (error) throw new Error(error.message)
  if (image.storage_path) {
    await deletePortfolioStorageFile(image.storage_path)
  }
}

// Achievements CRUD
export async function createAchievement(payload) {
  const client = requireSupabase()
  const { data, error } = await client.from('achievements').insert([payload]).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateAchievement(id, payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('achievements')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteAchievement(id) {
  const client = requireSupabase()
  const { error } = await client.from('achievements').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// Fun Contents CRUD
export async function createFunContent(payload) {
  const client = requireSupabase()
  const { data, error } = await client.from('fun_contents').insert([payload]).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateFunContent(id, payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('fun_contents')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteFunContent(id) {
  const client = requireSupabase()
  const { error } = await client.from('fun_contents').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// Social Links CRUD
export async function createSocialLink(payload) {
  const client = requireSupabase()
  const { data, error } = await client.from('social_links').insert([payload]).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateSocialLink(id, payload) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('social_links')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteSocialLink(id) {
  const client = requireSupabase()
  const { error } = await client.from('social_links').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

// Contact Messages management
export async function toggleMessageRead(id, isRead) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('contact_messages')
    .update({ is_read: isRead })
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteContactMessage(id) {
  const client = requireSupabase()
  const { error } = await client.from('contact_messages').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
