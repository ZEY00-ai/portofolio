import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient.js'

export function useAdminSession() {
  const [session, setSession] = useState(undefined) // undefined = masih dicek
  const [check, setCheck] = useState(null)

  useEffect(() => {
    if (!supabase) return setSession(null)
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id

  useEffect(() => {
    if (!userId) return
    let alive = true
    supabase.rpc('is_admin').then(({ data, error }) => {
      if (alive) setCheck({ userId, isAdmin: data === true, failed: Boolean(error) })
    })
    return () => { alive = false }
  }, [userId])

  const loading = session === undefined || Boolean(userId && check?.userId !== userId)

  return {
    loading,
    session,
    isAdmin: Boolean(userId) && check?.isAdmin === true,
    failed: Boolean(userId) && check?.failed === true,
  }
}