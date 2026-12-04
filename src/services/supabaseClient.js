import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// null jika env belum diisi, supaya halaman publik bisa memakai data fallback
export const supabase = url && key ? createClient(url, key) : null