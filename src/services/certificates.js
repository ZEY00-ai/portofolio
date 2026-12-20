import { supabase } from './supabaseClient.js'
import { fallbackCategories, fallbackCertificates } from '../data/certificates.js'

const fallback = { categories: fallbackCategories, certificates: fallbackCertificates }

const toCertificate = (r) => ({
  id: r.id,
  title: r.title,
  issuer: r.issuer,
  date: r.issued_at,
  category: r.category,
  credentialId: r.credential_id,
  imageUrl: r.image_url,
  verifyUrl: r.verify_url,
})

export async function getCertificates() {
  if (!supabase) return fallback
  try {
    const [cats, certs] = await Promise.all([
      supabase.from('certificate_categories').select('*').order('sort_order'),
      supabase.from('certificates').select('*').order('issued_at', { ascending: false }),
    ])
    if (cats.error) throw cats.error
    if (certs.error) throw certs.error
    if (!certs.data.length) return fallback
    return {
      categories: [
        { id: 'all', label: 'Semua' },
        ...cats.data.map((c) => ({ id: c.id, label: c.label, color: c.color })),
      ],
      certificates: certs.data.map(toCertificate),
    }
  } catch (err) {
    console.warn('Sertifikat dari Supabase gagal dimuat, memakai data contoh.', err)
    return fallback
  }
}