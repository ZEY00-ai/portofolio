import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient.js'

export const input = 'mt-1 min-h-11 w-full rounded border-2 border-ink bg-paper px-3 py-2 text-base font-normal'
export const button = 'min-h-11 min-w-11 rounded border-2 border-ink px-4 text-sm font-semibold disabled:opacity-50'
export const item = 'rounded-lg border-2 border-ink p-4'

export function useRows(table, column, ascending = true) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    const res = await supabase.from(table).select('*').order(column, { ascending })
    setError(res.error?.message ?? '')
    if (!res.error) setRows(res.data)
    setLoading(false)
  }, [table, column, ascending])

  useEffect(() => { reload() }, [reload])

  return { rows, loading, error, setError, reload }
}