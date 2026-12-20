import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const colors = { pink: 'bg-pink-folder', sky: 'bg-sky-folder', peach: 'bg-peach-folder', lime: 'bg-lime-folder' }
const empty = { id: '', label: '', color: 'lime', sort_order: 0 }

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const explain = (error) => {
  if (error.code === '23505') return 'Nama atau slug sudah dipakai.'
  return error.message
}

export default function CertificateCategoriesTab() {
  const { rows, loading, error, setError, reload } = useRows('certificate_categories', 'sort_order')
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const run = async (request) => {
    setBusy(true)
    const res = await request
    setBusy(false)
    setError(res.error ? explain(res.error) : '')
    if (!res.error) await reload()
    return !res.error
  }

  const reset = () => { setForm(empty); setEditing(false) }

  const save = async (e) => {
    e.preventDefault()
    const label = form.label.trim()
    const payload = { label, color: form.color, sort_order: Number(form.sort_order) }
    // Slug hanya dibuat sekali, supaya sertifikat tidak kehilangan kategorinya
    if (!editing) payload.id = form.id || slugify(label)
    if (!label || (!editing && !payload.id)) return setError('Nama harus berisi huruf atau angka.')
    const table = supabase.from('certificate_categories')
    const ok = await run(editing ? table.update(payload).eq('id', form.id) : table.insert(payload))
    if (ok) reset()
  }

  const remove = (row) => {
    if (window.confirm(`Hapus kategori "${row.label}"? Sertifikat di dalamnya menjadi "Tanpa kategori".`)) {
      run(supabase.from('certificate_categories').delete().eq('id', row.id))
    }
  }

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-red-700">{error}</p>}

      <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
        <label>Nama kategori
          <input name="label" required maxLength={50} value={form.label} onChange={change} className={input} />
        </label>
        <label>Slug {editing ? '(tidak bisa diubah)' : '(kosongkan agar otomatis)'}
          <input name="id" disabled={editing} pattern="[a-z0-9\-]*" value={form.id} onChange={change} className={`${input} disabled:opacity-50`} />
        </label>
        <label>Warna
          <select name="color" value={form.color} onChange={change} className={input}>
            {Object.keys(colors).map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Urutan
          <input name="sort_order" type="number" required value={form.sort_order} onChange={change} className={input} />
        </label>
        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{editing ? 'Simpan' : '+ Tambah'}</button>
          {editing && <button type="button" onClick={reset} className={button}>Batal</button>}
        </div>
      </form>

      {loading && <p role="status">Memuat…</p>}
      {!loading && rows.length === 0 && <p>Belum ada kategori sertifikat.</p>}
      {rows.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0">
            <span className={`inline-block rounded border border-ink px-2.5 py-0.5 text-sm font-semibold ${colors[row.color]}`}>{row.label}</span>
            <p className="mt-1 break-all font-mono text-xs text-zinc-700">{row.id} • urutan {row.sort_order}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => { setError(''); setForm({ ...row }); setEditing(true) }} className={button}>Edit</button>
            <button type="button" disabled={busy} onClick={() => remove(row)} className={`${button} text-red-700`}>Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}