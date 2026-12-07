import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient.js'

const input = 'min-h-11 w-full rounded border-2 border-ink bg-paper px-3 py-2 text-base'

const KEY = 'admin-login-guard'
const MAX_TRIES = 5
const BASE_LOCK_MS = 30_000
const MAX_LOCK_MS = 15 * 60_000

function readGuard() {
  try {
    const g = JSON.parse(localStorage.getItem(KEY))
    return { fails: g?.fails ?? 0, level: g?.level ?? 0, until: g?.until ?? 0 }
  } catch {
    return { fails: 0, level: 0, until: 0 }
  }
}

function writeGuard(g) {
  try { localStorage.setItem(KEY, JSON.stringify(g)) } catch { /* abaikan */ }
}

function clearGuard() {
  try { localStorage.removeItem(KEY) } catch { /* abaikan */ }
}

function formatTime(sec) {
  const m = Math.floor(sec / 60)
  const s = String(sec % 60).padStart(2, '0')
  return m > 0 ? `${m}:${s}` : `${sec} detik`
}

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [until, setUntil] = useState(() => readGuard().until)
  const [now, setNow] = useState(() => Date.now())

  // Hitung mundur selama form terkunci
  useEffect(() => {
    if (until <= Date.now()) return
    const id = setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n >= until) clearInterval(id)
    }, 500)
    return () => clearInterval(id)
  }, [until])

  const remaining = Math.max(0, Math.ceil((until - now) / 1000))
  const locked = remaining > 0

  const submit = async (e) => {
    e.preventDefault()
    if (locked || busy) return
    if (!supabase) return setError('Supabase belum dikonfigurasi. Cek .env.local.')

    // Cek ulang dari storage supaya lockout tetap berlaku antar tab
    const guard = readGuard()
    if (guard.until > Date.now()) {
      setUntil(guard.until)
      setNow(Date.now())
      return
    }

    setBusy(true)
    setError('')
    const { error: failed } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)

    if (!failed) {
      clearGuard()
      return
    }

    // Rate limit dari server Supabase: jangan dihitung sebagai password salah
    if (failed.status === 429 || failed.code === 'over_request_rate_limit') {
      setError('Terlalu banyak percobaan dari jaringan ini. Tunggu beberapa menit lalu coba lagi.')
      return
    }

    const fails = guard.fails + 1
    if (fails >= MAX_TRIES) {
      const lockMs = Math.min(BASE_LOCK_MS * 2 ** guard.level, MAX_LOCK_MS)
      const next = Date.now() + lockMs
      writeGuard({ fails: 0, level: guard.level + 1, until: next })
      setNow(Date.now())
      setUntil(next)
      setError('')
      return
    }

    writeGuard({ ...guard, fails })
    const left = MAX_TRIES - fails
    setError(
      failed.message === 'Invalid login credentials'
        ? `Email atau password salah. Sisa percobaan: ${left}.`
        : `Gagal masuk: ${failed.message}`
    )
  }

  return (
    <main className="dot-grid hero-grain relative isolate flex min-h-[100dvh] items-center justify-center px-6 py-12">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl border-2 border-ink bg-white p-6 shadow-[6px_6px_0_#18181B]">
        <span className="inline-block rounded border border-ink bg-pink-folder px-2.5 py-0.5 font-mono text-xs">ADMIN</span>
        <h1 className="font-display text-3xl uppercase">Masuk CMS</h1>
        <label className="block text-sm font-semibold">
          Email
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={`mt-1 ${input}`} />
        </label>
        <label className="block text-sm font-semibold">
          Password
          <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`mt-1 ${input}`} />
        </label>
        {locked && (
          <p role="alert" className="rounded border border-red-700 bg-red-50 px-3 py-2 text-sm text-red-800">
            Terlalu banyak percobaan gagal. Coba lagi dalam {formatTime(remaining)}.
          </p>
        )}
        {!locked && error && (
          <p role="alert" className="rounded border border-red-700 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
        )}
        <button type="submit" disabled={busy || locked} className="btn-primary w-full disabled:opacity-60">
          {locked ? `Terkunci (${formatTime(remaining)})` : busy ? 'Memeriksa…' : 'Masuk'}
        </button>
        <a href="/" className="flex min-h-11 items-center justify-center text-sm underline">← Kembali ke portofolio</a>
      </form>
    </main>
  )
}