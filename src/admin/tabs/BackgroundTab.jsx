import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const sections = [
  {
    table: 'experiences',
    title: 'Pengalaman',
    fields: [
      { name: 'role', label: 'Peran / jabatan', required: true },
      { name: 'organization', label: 'Organisasi / tempat', required: true },
      { name: 'start_year', label: 'Tahun mulai', type: 'number' },
      { name: 'end_year', label: 'Tahun selesai (kosongkan jika masih berjalan)', type: 'number' },
      { name: 'description', label: 'Deskripsi singkat', multiline: true, wide: true },
      { name: 'sort_order', label: 'Urutan', type: 'number', required: true },
    ],
    heading: (r) => r.role,
    sub: (r) => r.organization,
  },
  {
    table: 'education',
    title: 'Pendidikan',
    fields: [
      { name: 'institution', label: 'Nama sekolah / kampus', required: true, wide: true },
      { name: 'level', label: 'Jenjang' },
      { name: 'major', label: 'Jurusan / program studi' },
      { name: 'start_year', label: 'Tahun mulai', type: 'number' },
      { name: 'end_year', label: 'Tahun selesai (kosongkan jika masih berjalan)', type: 'number' },
      { name: 'sort_order', label: 'Urutan', type: 'number', required: true },
    ],
    heading: (r) => r.institution,
    sub: (r) => [r.level, r.major].filter(Boolean).join(' • '),
  },
]

const period = (r) => (r.start_year || r.end_year ? `${r.start_year ?? '?'} – ${r.end_year ?? 'sekarang'}` : '')

function Section({ table, title, fields, heading, sub }) {
  const blank = Object.fromEntries(fields.map((f) => [f.name, f.name === 'sort_order' ? 0 : '']))
  const { rows, loading, error, setError, reload } = useRows(table, 'sort_order')
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const run = async (request) => {
    setBusy(true)
    const res = await request
    setBusy(false)
    setError(res.error?.message ?? '')
    if (!res.error) await reload()
    return !res.error
  }

  const save = async (e) => {
    e.preventDefault()
    const payload = {}
    for (const f of fields) {
      const v = form[f.name]
      if (f.type === 'number') payload[f.name] = v === '' || v == null ? (f.name === 'sort_order' ? 0 : null) : Number(v)
      else payload[f.name] = String(v ?? '').trim() || null
    }
    const table_ = supabase.from(table)
    const ok = await run(form.id ? table_.update(payload).eq('id', form.id) : table_.insert(payload))
    if (ok) setForm(blank)
  }

  const edit = (row) => setForm({ id: row.id, ...Object.fromEntries(fields.map((f) => [f.name, row[f.name] ?? ''])) })

  const remove = (row) => {
    if (window.confirm(`Hapus "${heading(row)}"?`)) run(supabase.from(table).delete().eq('id', row.id))
  }

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl uppercase">{title}</h3>
      {error && <p role="alert" className="text-red-700">{error}</p>}

      <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
        {fields.map(({ name, label, type, required, multiline, wide }) => {
          const Tag = multiline ? 'textarea' : 'input'
          return (
            <label key={name} className={wide ? 'md:col-span-2' : undefined}>{label}
              <Tag name={name} type={multiline ? undefined : type ?? 'text'} rows={multiline ? 3 : undefined} required={required} value={form[name]} onChange={change} className={input} />
            </label>
          )
        })}
        <div className="flex gap-2 md:col-span-2">
          <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{form.id ? 'Simpan' : '+ Tambah'}</button>
          {form.id && <button type="button" onClick={() => setForm(blank)} className={button}>Batal</button>}
        </div>
      </form>

      {loading && <p role="status">Memuat…</p>}
      {!loading && !rows.length && <p className="text-sm text-zinc-700">Belum ada data.</p>}
      {rows.map((row) => (
        <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0">
            <p className="font-semibold">{heading(row)}</p>
            {sub(row) && <p className="text-sm text-zinc-700">{sub(row)}</p>}
            {period(row) && <p className="font-mono text-xs text-muted">{period(row)}</p>}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => edit(row)} className={button}>Edit</button>
            <button type="button" disabled={busy} onClick={() => remove(row)} className={`${button} text-red-700`}>Hapus</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function BackgroundTab() {
  return (
    <div className="space-y-10">
      {sections.map((s) => <Section key={s.table} {...s} />)}
    </div>
  )
}