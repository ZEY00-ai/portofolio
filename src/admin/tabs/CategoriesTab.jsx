import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const colors = { pink: 'bg-pink-folder', sky: 'bg-sky-folder', peach: 'bg-peach-folder', lime: 'bg-lime-folder' }
const empty = { name: '', slug: '', color: 'pink', sort_order: 0 }

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const explain = (error) => {
  if (error.code === '23505') return 'Nama atau slug sudah dipakai.'
  if (error.code === '23503') return 'Kategori masih dipakai proyek. Pindahkan atau hapus proyeknya dulu.'
  return error.message
}

export default function CategoriesTab() {
  const { rows, loading, error, setError, reload } = useRows('categories', 'sort_order')
  const [form, setForm] = useState(empty)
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

  const save = async (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const payload = { name, color: form.color, sort_order: Number(form.sort_order) }
    // Slug hanya dibuat sekali, supaya filter folder tidak putus saat nama diganti
    if (!form.id) payload.slug = form.slug || slugify(name)
    if (!name || (!form.id && !payload.slug)) return setError('Nama harus berisi huruf atau angka.')
    const table = supabase.from('categories')
    const ok = await run(form.id ? table.update(payload).eq('id', form.id) : table.insert(payload))
    if (ok) setForm(empty)
  }

  const remove = (row) => {
    if (window.confirm(`Hapus kategori "${row.name}"?`)) run(supabase.from('categories').delete().eq('id', row.id))
  }

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-red-700">{error}</p>}

      <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
        <label>Nama kategori
          <input name="name" required maxLength={50} value={form.name} onChange={change} className={input} />
        </label>
        <label>Slug {form.id ? '(tidak bisa diubah)' : '(kosongkan agar otomatis)'}
          <input name="slug" disabled={Boolean(form.id)} pattern="[a-z0-9\-]*" value={form.slug} onChange={change} className={`${input} disabled:opacity-50`} />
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
          <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{form.id ? 'Simpan' : '+ Tambah'}</button>
          {form.id && <button type="button" onClick={() => setForm(empty)} className={button}>Batal</button>}
        </div>
      </form>

      {loading && <p role="status">Memuat…</p>}
      {!loading && rows.length === 0 && <p>Belum ada kategori.</p>}
      {rows.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0">
            <span className={`inline-block rounded border border-ink px-2.5 py-0.5 text-sm font-semibold ${colors[row.color]}`}>{row.name}</span>
            <p className="mt-1 break-all font-mono text-xs text-zinc-700">{row.slug} • urutan {row.sort_order}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => { setError(''); setForm({ ...row }) }} className={button}>Edit</button>
            <button type="button" disabled={busy} onClick={() => remove(row)} className={`${button} text-red-700`}>Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}