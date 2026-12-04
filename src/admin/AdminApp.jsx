import { Navigate, Route, Routes } from 'react-router-dom'
import { supabase } from '../services/supabaseClient.js'
import AdminDashboard from './AdminDashboard.jsx'
import AdminLogin from './AdminLogin.jsx'
import { useAdminSession } from './useAdminSession.js'

function Notice({ children }) {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center">
      {children}
    </main>
  )
}

export default function AdminApp() {
  const { loading, session, isAdmin, failed } = useAdminSession()

  if (loading) return <Notice><p role="status">Memeriksa sesi…</p></Notice>

  if (session && !isAdmin) {
    return (
      <Notice>
        <p role="alert">{failed ? 'Gagal memeriksa hak akses. Cek koneksi dan SQL is_admin.' : 'Akun ini bukan admin.'}</p>
        <button type="button" onClick={() => supabase.auth.signOut()} className="btn-primary">Keluar</button>
      </Notice>
    )
  }

  return (
    <Routes>
      <Route path="login" element={session ? <Navigate to="/admin" replace /> : <AdminLogin />} />
      <Route path="/" element={session ? <AdminDashboard email={session.user.email} /> : <Navigate to="/admin/login" replace />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}