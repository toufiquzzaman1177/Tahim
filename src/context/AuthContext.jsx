import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

const AuthContext = createContext(null)

async function verifyAdminRecord(userId) {
  if (!supabase || !userId) return null
  const { data, error } = await supabase
    .from('admins')
    .select('id, email, full_name')
    .eq('id', userId)
    .maybeSingle()

  if (error || !data) return null
  return data
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [adminUser, setAdminUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(isSupabaseConfigured && supabase))

  const syncSession = useCallback(async (nextSession) => {
    setSession(nextSession)
    if (!nextSession?.user) {
      setAdminUser(null)
      setLoading(false)
      return
    }
    const adminRow = await verifyAdminRecord(nextSession.user.id)
    setAdminUser(adminRow)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return
    }

    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        syncSession(data.session)
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        syncSession(nextSession)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [syncSession])

  const signIn = async (email, password) => {
    if (!supabase) {
      throw new Error('Supabase is not configured. Check your environment variables.')
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (error) {
      throw new Error(error.message || 'Invalid login credentials.')
    }

    const adminRow = await verifyAdminRecord(data.user?.id)
    if (!adminRow) {
      await supabase.auth.signOut()
      throw new Error(
        'Access denied. This account is not registered as an authorized portfolio admin.'
      )
    }

    setSession(data.session)
    setAdminUser(adminRow)
    return adminRow
  }

  const signOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setSession(null)
    setAdminUser(null)
  }

  const value = {
    session,
    adminUser,
    isAuthenticated: Boolean(session && adminUser),
    loading,
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
