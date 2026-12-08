import { useRef, useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const CATEGORIES = ['life', 'education', 'builder', 'era']

const label = (row) => `${MONTHS[row.month - 1]} ${row.year}`
const table = () => supabase.from('chronicle_months')

export default function ChronicleTab() {
  // Batas atas mengikuti tanggal di perangkat
  const now = new Date()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth() + 1
  const years = Array.from({ length: nowYear - 2005 }, (_, i) => 2006 + i)
  const firstMonth = (y) => (y === 2006 ? 4 : 1)
  const lastMonth = (y) => (y === nowYear ? nowMonth : 12)
  const emptyForm = () => ({ year: nowYear, month: nowMonth, era: '', title: '', summary: '', category: 'life' })

  const { rows, loading, error, setError, reload } = useRows('chronicle_months', 'year')
  const [form, setForm] = useState(emptyForm)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [year, setYear] = useState('all')
  const [month, setMonth] = useState('all')
  const [query, setQuery] = useState('')
  const formRef = useRef(null)

  const change = (e) => {
    const { name, value } = e.target
    const next = { ...form, [name]: value }
    if (name === 'year') {
      const y = Number(value)
      next.month = Math.min(Math.max(Number(form.month), firstMonth(y)), lastMonth(y))
    }
    setForm(next)
  }

  const monthChoices = MONTHS.map((name, i) => ({ name, value: i + 1 })).filter(
    (m) => form.id || (m.value >= firstMonth(Number(form.year)) && m.value <= lastMonth(Number(form.year))))

  const q = query.trim().toLowerCase()
  const shown = rows
    .filter((row) =>
      (year === 'all' || row.year === Number(year)) &&
      (month === 'all' || row.month === Number(month)) &&
      `${label(row)} ${row.title} ${row.summary} ${row.era}`.toLowerCase().includes(q))
    .sort((a, b) => a.year - b.year || a.month - b.month)

  const save = async (e) => {
    e.preventDefault()
    setNotice('')
    const payload = {
      year: Number(form.year),
      month: Number(form.month),
      era: form.era.trim(),
      title: form.title.trim(),
      summary: form.summary.trim(),
      category: form.category,
    }
    const code = payload.year * 100 + payload.month
    if (code < 200604 || code > nowYear * 100 + nowMonth) return setError('Rentang hanya April 2006 sampai bulan sekarang.')
    if (!payload.title) return setError('Judul wajib diisi.')

    const upsert = () => table().upsert(payload, { onConflict: 'year,month' })

    setBusy(true)
    let res = form.id ? await upsert() : await table().insert(payload)
    // 23505 = bulan itu sudah punya catatan
    if (!form.id && res.error?.code === '23505') {
      if (!window.confirm(`${label(payload)} sudah punya catatan. Timpa dengan isian ini?`)) return setBusy(false)
      res = await upsert()
    }
    setBusy(false)
    if (res.error) return setError(res.error.message)

    setError('')
    setForm(emptyForm())
    setNotice(`Tersimpan: ${label(payload)}.`)
    await reload()
  }

  const edit = (row) => {
    setError('')
    setNotice('')
    setForm({ ...row })
    formRef.current.scrollIntoView({ block: 'start' })
  }

  const remove = async (row) => {
    if (!window.confirm(`Hapus catatan ${label(row)} "${row.title}"?`)) return
    setNotice('')
    setBusy(true)
    const res = await table().delete().eq('id', row.id).select()
    setBusy(false)
    if (res.error) return setError(res.error.message)
    // Jika ditolak RLS, Supabase tidak memberi error, hanya 0 baris terhapus
    if (res.data.length === 0) return setError('Tidak ada data yang terhapus. Cek akses admin.')

    setError('')
    if (form.id === row.id) setForm(emptyForm())
    setNotice(`Dihapus: ${label(row)}.`)
    await reload()
  }

  return (
    <div className="space-y-4">
      <form ref={formRef} onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
        <label>Tahun
          <select name="year" disabled={Boolean(form.id)} value={form.year} onChange={change} className={`${input} disabled:opacity-50`}>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <label>Bulan
          <select name="month" disabled={Boolean(form.id)} value={form.month} onChange={change} className={`${input} disabled:opacity-50`}>
            {monthChoices.map((m) => <option key={m.value} value={m.value}>{m.name}</option>)}
          </select>
        </label>
        <label className="md:col-span-2">Judul
          <input name="title" required value={form.title} onChange={change} className={input} />
        </label>
        <label className="md:col-span-2">Cerita
          <textarea name="summary" rows={4} value={form.summary} onChange={change} className={input} />
        </label>
        <label>Kategori
          <select name="category" value={form.category} onChange={change} className={input}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Era (kosongkan agar otomatis)
          <input name="era" value={form.era} onChange={change} className={input} />
        </label>
        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{form.id ? 'Simpan' : '+ Tambah'}</button>
          {form.id && <button type="button" onClick={() => setForm(emptyForm())} className={button}>Batal</button>}
        </div>
      </form>

      {error && <p role="alert" className="text-red-700">{error}</p>}
      {notice && <p role="status" className="font-semibold">{notice}</p>}

      <div className="grid gap-3 text-sm font-semibold sm:grid-cols-3">
        <label>Filter tahun
          <select value={year} onChange={(e) => setYear(e.target.value)} className={input}>
            <option value="all">Semua tahun</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </label>
        <label>Filter bulan
          <select value={month} onChange={(e) => setMonth(e.target.value)} className={input}>
            <option value="all">Semua bulan</option>
            {MONTHS.map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
          </select>
        </label>
        <label>Cari
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={input} />
        </label>
      </div>

      {loading && <p role="status">Memuat…</p>}
      {!loading && shown.length === 0 && <p>{rows.length === 0 ? 'Belum ada catatan.' : 'Tidak ada catatan yang cocok.'}</p>}
      {shown.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0">
            <p className="font-mono text-xs text-zinc-700">{label(row)} • {row.category}</p>
            <p className="break-words font-semibold">{row.title}</p>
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