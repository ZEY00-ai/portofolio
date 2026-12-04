import { useEffect, useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, item } from '../shared.js'

const count = (table) => supabase.from(table).select('*', { count: 'exact', head: true })

export default function Overview() {
  const [stats, setStats] = useState(null)
  const [open, setOpen] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      count('projects'),
      count('skills'),
      count('contact_messages').eq('is_read', false),
      supabase.from('site_settings').select('is_open_for_collaboration').eq('id', 1).single(),
    ]).then((results) => {
      const failed = results.find((r) => r.error)
      if (failed) return setError(failed.error.message || 'Gagal memuat ringkasan.')
      const [p, s, m, settings] = results
      setStats([['Proyek', p.count], ['Keahlian', s.count], ['Pesan belum dibaca', m.count]])
      setOpen(settings.data.is_open_for_collaboration)
    })
  }, [])

  const toggle = async () => {
    setBusy(true)
    const { data, error: failed } = await supabase
      .from('site_settings')
      .update({ is_open_for_collaboration: !open })
      .eq('id', 1)
      .select()
      .single()
    setBusy(false)
    setError(failed?.message ?? '')
    if (!failed) setOpen(data.is_open_for_collaboration)
  }

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {!stats && !error && <p role="status">Memuat…</p>}
      {stats && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(([label, value]) => (
              <div key={label} className={item}>
                <p className="font-display text-4xl">{value}</p>
                <p className="text-sm text-zinc-700">{label}</p>
              </div>
            ))}
          </div>
          <div className={`${item} flex flex-wrap items-center justify-between gap-3`}>
            <span className="font-semibold">Status Kolaborasi</span>
            <button type="button" role="switch" aria-checked={open} aria-label="Status Kolaborasi" disabled={busy} onClick={toggle} className={`${button} ${open ? 'bg-lime-folder' : 'bg-soft'}`}>
              {open ? '● Terbuka' : '○ Tertutup'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}