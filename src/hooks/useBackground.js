import { fetchBackground } from '../services/supabaseData.js'
import { useAsync } from './useAsync.js'

// Satu permintaan dipakai bersama, sama seperti useSettings
let cache
const load = () => (cache ??= fetchBackground().catch((error) => { cache = undefined; throw error }))

export function useBackground() {
  return useAsync(load).data ?? { education: [], experiences: [] }
}