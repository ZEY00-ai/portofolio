import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const BUCKET = 'certificates'
const MAX_SIZE = 3 * 1024 * 1024 // 3 MB, sama dengan batas bucket
const TYPES = ['image/jpeg', 'image/png', 'image/webp']
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

const empty = { title: '', issuer: '', issued_at: '', category: '', credential_id: '', verify_url: '', image_url: '', image_path: '' }

const texts = [
  ['title', 'Judul sertifikat', { required: true, maxLength: 150 }],
  ['issuer', 'Penerbit', { required: true, maxLength: 120 }],
  ['issued_at', 'Bulan terbit', { type: 'month' }],
  ['credential_id', 'ID kredensial', { maxLength: 100 }],
  ['verify_url', 'URL verifikasi', { type: 'url', pattern: 'https?://.*' }],
]

const bucket = () => supabase.storage.from(BUCKET)
const removeImage = (path) => (path ? bucket().remove([path]) : null)

export default function CertificatesTab() {
  const { rows, loading, error, setError, reload } = useRows('certificates', 'issued_at', false)
  const categories = useRows('certificate_categories', 'sort_order')
  const [form, setForm] = useState(null)
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)

  const labelOf = (id) => categories.rows.find((c) => c.id === id)?.label ?? 'Tanpa kategori'

  const edit = (row) => {
    setError('')
    setFile(null)
    if (!row) return setForm({ ...empty })
    const values = Object.fromEntries(Object.keys(empty).map((k) => [k, row[k] ?? '']))
    setForm({ ...values, id: row.id })
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    if (file && !TYPES.includes(file.type)) return setError('Foto harus JPG, PNG, atau WebP.')
    if (file && file.size > MAX_SIZE) return setError('Ukuran foto maksimal 3 MB.')

    setBusy(true)
    setError('')
    const { id, ...values } = form
    let uploaded = null
    try {
      if (file) {
        const path = `${crypto.randomUUID()}.${EXT[file.type]}`
        const up = await bucket().upload(path, file, { contentType: file.type, cacheControl: '31536000' })
        if (up.error) throw up.error
        uploaded = { path, url: bucket().getPublicUrl(path).data.publicUrl }
      }
      const payload = {
        title: values.title.trim(),
        issuer: values.issuer.trim(),
        issued_at: values.issued_at || null,
        category: values.category || null, // kolom ini relasi: kosong harus null
        credential_id: values.credential_id.trim() || null,
        verify_url: values.verify_url.trim() || null,
        image_url: uploaded?.url ?? (values.image_url || null),
        image_path: uploaded?.path ?? (values.image_path || null),
      }
      const table = supabase.from('certificates')
      const res = id ? await table.update(payload).eq('id', id) : await table.insert(payload)
      if (res.error) throw res.error
      if (uploaded) await removeImage(values.image_path) // foto lama diganti
      setForm(null)
      setFile(null)
      await reload()
    } catch (err) {
      if (uploaded) await removeImage(uploaded.path) // batalkan unggahan yatim
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (row) => {
    if (!window.confirm(`Hapus sertifikat "${row.title}"?`)) return
    const res = await supabase.from('certificates').delete().eq('id', row.id)
    if (res.error) return setError(res.error.message)
    await removeImage(row.image_path)
    reload()
  }

  return (
    <div className="space-y-4">
      {(error || categories.error) && <p role="alert" className="text-red-700">{error || categories.error}</p>}
      {!form && <button type="button" onClick={() => edit()} className={`${button} bg-ink text-white`}>+ Tambah Sertifikat</button>}

      {form && (
        <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
          {texts.map(([name, label, props]) => (
            <label key={name}>{label}
              <input name={name} value={form[name]} onChange={change} className={input} {...props} />
            </label>
          ))}
          <label>Kategori
            <select name="category" value={form.category} onChange={change} className={input}>
              <option value="">Tanpa kategori</option>
              {categories.rows.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label className="md:col-span-2">Foto sertifikat (JPG, PNG, WebP, maks 3 MB)
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setFile(e.target.files[0] ?? null)} className={input} />
          </label>
          {form.image_url && (
            <div className="md:col-span-2">
              <img src={form.image_url} alt="Foto sertifikat saat ini" className="h-24 rounded border border-line" />
              <p className="mt-1 text-xs font-normal text-zinc-700">
                {file ? 'Foto ini akan diganti dengan file yang baru dipilih.' : 'Foto saat ini. Pilih file baru untuk menggantinya.'}
              </p>
            </div>
          )}
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{busy ? 'Menyimpan…' : 'Simpan'}</button>
            <button type="button" disabled={busy} onClick={() => { setForm(null); setFile(null) }} className={button}>Batal</button>
          </div>
        </form>
      )}

      {loading && <p role="status">Memuat…</p>}
      {!loading && rows.length === 0 && <p>Belum ada sertifikat.</p>}
      {rows.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="flex min-w-0 items-center gap-3">
            {row.image_url && <img src={row.image_url} alt="" className="h-12 w-16 shrink-0 rounded border border-line object-cover" />}
            <div className="min-w-0">
              <p className="font-bold">{row.title}</p>
              <p className="text-sm text-zinc-700">{row.issuer} • {labelOf(row.category)}{row.issued_at ? ` • ${row.issued_at}` : ''}</p>
            </div>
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