import { supabase } from './supabaseClient.js'

const BUCKET = 'certificates'
const MAX_SIZE = 3 * 1024 * 1024 // 3 MB, sama dengan batas bucket
const TYPES = ['image/jpeg', 'image/png', 'image/webp']
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

// Unggah foto. Mengembalikan { url, path }: url untuk ditampilkan,
// path untuk menghapus file nanti. Keduanya disimpan di tabel certificates.
export async function uploadCertificateImage(file) {
  if (!TYPES.includes(file.type)) throw new Error('Foto harus JPG, PNG, atau WebP.')
  if (file.size > MAX_SIZE) throw new Error('Ukuran foto maksimal 3 MB.')

  const path = `${crypto.randomUUID()}.${EXT[file.type]}`
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: '31536000' })
  if (error) throw error

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return { url: data.publicUrl, path }
}

// Hapus foto lama (saat sertifikat dihapus atau fotonya diganti)
export async function deleteCertificateImage(path) {
  if (!path) return
  const { error } = await supabase.storage.from(BUCKET).remove([path])
  if (error) console.warn('Foto lama tidak bisa dihapus:', error.message)
}