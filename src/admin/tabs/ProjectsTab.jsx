import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const colors = ['pink', 'sky', 'peach', 'lime']
const empty = { order_number: '', title: '', subtitle: '', category: '', accent_color: 'pink', description: '', architecture_notes: '', data_flow: '', tech_stack: '', year: '', role: '', github_url: '', demo_url: '', thumbnail_url: '' }

const texts = [
  ['order_number', 'Nomor urut (contoh 01)', { required: true }],
  ['title', 'Judul', { required: true }],
  ['subtitle', 'Subjudul'],
  ['year', 'Tahun'],
  ['role', 'Peran'],
  ['tech_stack', 'Tech stack (pisahkan dengan koma)'],
  ['github_url', 'URL GitHub', { type: 'url', pattern: 'https?://.*' }],
  ['demo_url', 'URL Demo', { type: 'url', pattern: 'https?://.*' }],
]
const areas = [
  ['description', 'Deskripsi', true],
  ['architecture_notes', 'Catatan arsitektur'],
  ['data_flow', 'Alur data (satu langkah per baris)'],
]

const bucket = () => supabase.storage.from('project-thumbnails')
const removeImage = (url) => {
  const path = url?.split('/project-thumbnails/')[1]
  return path ? bucket().remove([path]) : null
}
const split = (text, by) => text.split(by).map((s) => s.trim()).filter(Boolean)

export default function ProjectsTab() {
  const { rows, loading, error, setError, reload } = useRows('projects', 'order_number')
  const categories = useRows('categories', 'sort_order')
  const [form, setForm] = useState(null)
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)

  const edit = (row) => {
    setError('')
    setFile(null)
    if (!row) return setForm({ ...empty })
    const values = Object.fromEntries(Object.keys(empty).map((k) => [k, row[k] ?? '']))
    setForm({ ...values, id: row.id, tech_stack: row.tech_stack.join(', '), data_flow: row.data_flow.join('\n') })
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { id, ...values } = form
    let uploaded = ''
    try {
      if (file) {
        const path = `${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`
        const up = await bucket().upload(path, file)
        if (up.error) throw up.error
        uploaded = bucket().getPublicUrl(path).data.publicUrl
      }
      const payload = {
        ...values,
        tech_stack: split(values.tech_stack, ','),
        data_flow: split(values.data_flow, '\n'),
        thumbnail_url: uploaded || values.thumbnail_url,
      }
      const table = supabase.from('projects')
      const res = id ? await table.update(payload).eq('id', id) : await table.insert(payload)
      if (res.error) throw res.error
      if (uploaded) await removeImage(values.thumbnail_url)
      setForm(null)
      await reload()
    } catch (err) {
      if (uploaded) await removeImage(uploaded)
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (row) => {
    if (!window.confirm(`Hapus proyek "${row.title}"?`)) return
    const res = await supabase.from('projects').delete().eq('id', row.id)
    if (res.error) return setError(res.error.message)
    await removeImage(row.thumbnail_url)
    reload()
  }

  return (
    <div className="space-y-4">
      {(error || categories.error) && <p role="alert" className="text-red-700">{error || categories.error}</p>}
      {!form && <button type="button" onClick={() => edit()} className={`${button} bg-ink text-white`}>+ Tambah Proyek</button>}

      {form && (
        <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
          {texts.map(([name, label, props]) => (
            <label key={name}>{label}
              <input name={name} value={form[name]} onChange={change} className={input} {...props} />
            </label>
          ))}
          <label>Kategori
            <select name="category" required value={form.category} onChange={change} className={input}>
              <option value="">Pilih kategori</option>
              {categories.rows.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label>Warna aksen
            <select name="accent_color" value={form.accent_color} onChange={change} className={input}>
              {colors.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          {areas.map(([name, label, required]) => (
            <label key={name} className="md:col-span-2">{label}
              <textarea name={name} rows="3" required={required} value={form[name]} onChange={change} className={input} />
            </label>
          ))}
          <label className="md:col-span-2">Thumbnail (PNG, JPG, WEBP, maks 2 MB)
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setFile(e.target.files[0] ?? null)} className={input} />
          </label>
          {form.thumbnail_url && <img src={form.thumbnail_url} alt="Thumbnail saat ini" className="h-24 rounded border border-line" />}
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
            <button type="button" disabled={busy} onClick={() => setForm(null)} className={button}>Batal</button>
          </div>
        </form>
      )}

      {loading && <p role="status">Memuat…</p>}
      {!loading && rows.length === 0 && <p>Belum ada proyek.</p>}
      {rows.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0">
            <p className="font-bold">{row.order_number} · {row.title}</p>
            <p className="text-sm text-zinc-700">{row.category}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => edit(row)} className={button}>Edit</button>
            <button type="button" disabled={busy} onClick={() => remove(row)} className={`${button} text-red-700`}>Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}