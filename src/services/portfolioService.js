// Satu-satunya tempat yang diubah saat pindah ke Supabase.
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getProjects() {
  await wait(300)
  return projects
}

// Sementara lewat aplikasi email pengunjung, tidak disimpan di mana pun
export async function sendMessage({ name, email, message }) {
  if (!profile.email) return { mode: 'demo' }
  const subject = encodeURIComponent(`Pesan portofolio dari ${name.trim()}`)
  const body = encodeURIComponent(`${message.trim()}\n\nNama: ${name.trim()}\nEmail: ${email.trim()}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  return { mode: 'mailto' }
}

// Like (dummy): hanya tersimpan di browser pengunjung ini
const LIKES_KEY = 'portfolio-liked-projects'

function readLiked() {
  try {
    const saved = JSON.parse(localStorage.getItem(LIKES_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export async function getLikes() {
  return Object.fromEntries(readLiked().map((id) => [id, { liked: true, count: 1 }]))
}

export async function toggleLike(projectId) {
  const saved = readLiked()
  const liked = !saved.includes(projectId)
  const next = liked ? [...saved, projectId] : saved.filter((id) => id !== projectId)
  localStorage.setItem(LIKES_KEY, JSON.stringify(next))
  return { liked, count: liked ? 1 : 0 }
}