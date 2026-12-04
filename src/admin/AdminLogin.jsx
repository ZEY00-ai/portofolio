import { useState } from 'react'
import { supabase } from '../services/supabaseClient.js'

const input = 'min-h-11 w-full rounded border-2 border-ink bg-paper px-3 py-2 text-base'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!supabase) return setError('Supabase belum dikonfigurasi. Cek .env.local.')
    setBusy(true)
    setError('')
    const { error: failed } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (failed) {
      setError(failed.message === 'Invalid login credentials' ? 'Email atau password salah.' : `Gagal masuk: ${failed.message}`)
    }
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
        {error && <p role="alert" className="rounded border border-red-700 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
          {busy ? 'Memeriksa…' : 'Masuk'}
        </button>
        <a href="/" className="flex min-h-11 items-center justify-center text-sm underline">← Kembali ke portofolio</a>
      </form>
    </main>
  )
}