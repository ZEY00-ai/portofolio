import { supabase } from '../../services/supabaseClient.js'
import { button, item, useRows } from '../shared.js'

// Membuka jendela tulis email Gmail (web), bukan aplikasi email bawaan
const gmailReply = (to, subject) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}`

export default function MessagesTab() {
  const { rows, loading, error, setError, reload } = useRows('contact_messages', 'created_at', false)

  const run = async (request) => {
    const res = await request
    if (res.error) return setError(res.error.message)
    reload()
  }
  const table = () => supabase.from('contact_messages')

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button type="button" onClick={reload} className={button}>↻ Muat ulang</button>
      {loading && <p role="status">Memuat…</p>}
      {!loading && rows.length === 0 && <p>Belum ada pesan.</p>}
      {rows.map((m) => (
        <article key={m.id} className={`${item} ${m.is_read ? '' : 'bg-peach-folder/40'}`}>
          <p className="font-bold">{m.sender_name} {!m.is_read && <span className="rounded bg-ink px-2 py-0.5 text-xs text-white">Baru</span>}</p>
          <p className="break-all font-mono text-xs text-zinc-700">{m.sender_email} • {new Date(m.created_at).toLocaleString('id-ID')}</p>
          <p className="my-3 whitespace-pre-wrap break-words text-sm">{m.message}</p>
          <div className="flex flex-wrap gap-2">
            {!m.is_read && <button type="button" onClick={() => run(table().update({ is_read: true }).eq('id', m.id))} className={button}>Tandai Dibaca</button>}
            <a href={gmailReply(m.sender_email, 'Balasan dari Daffa Abrar')} target="_blank" rel="noopener noreferrer" className={`${button} inline-flex items-center`}>Balas via Email</a>
            <button type="button" onClick={() => window.confirm('Hapus pesan ini?') && run(table().delete().eq('id', m.id))} className={`${button} text-red-700`}>Hapus Pesan</button>
          </div>
        </article>
      ))}
    </div>
  )
}