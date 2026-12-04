import { useState } from 'react'
import { supabase } from '../../services/supabaseClient.js'
import { button, input, item, useRows } from '../shared.js'

const categories = { '01': 'Backend & API', '02': 'Frontend & Mobile', '03': 'Database & BaaS', '04': 'DevOps & Tools' }
const empty = { category_code: '01', name: '', used_in_projects: '', sort_order: 0 }

export default function SkillsTab() {
  const { rows, loading, error, setError, reload } = useRows('skills', 'sort_order')
  const [form, setForm] = useState(empty)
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
    const original = rows.find((r) => r.id === form.id)
    const payload = {
      category_code: form.category_code,
      category_name: categories[form.category_code],
      name: form.name.trim(),
      used_in_projects: form.used_in_projects.trim() || null,
      sort_order: Number(form.sort_order),
    }
    // Pindah kategori: status default dilepas agar tidak bentrok
    if (original && original.category_code !== form.category_code) payload.is_default_active = false
    const table = supabase.from('skills')
    const ok = await run(form.id ? table.update(payload).eq('id', form.id) : table.insert(payload))
    if (ok) setForm(empty)
  }

  const remove = (row) => {
    if (window.confirm(`Hapus "${row.name}"?`)) run(supabase.from('skills').delete().eq('id', row.id))
  }

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <form onSubmit={save} className={`${item} grid gap-3 text-sm font-semibold md:grid-cols-2`}>
        <label>Kategori
          <select name="category_code" value={form.category_code} onChange={change} className={input}>
            {Object.entries(categories).map(([code, label]) => <option key={code} value={code}>{code} {label}</option>)}
          </select>
        </label>
        <label>Nama teknologi<input name="name" required value={form.name} onChange={change} className={input} /></label>
        <label>Dipakai di (pisahkan dengan koma)<input name="used_in_projects" value={form.used_in_projects} onChange={change} className={input} /></label>
        <label>Urutan<input name="sort_order" type="number" required value={form.sort_order} onChange={change} className={input} /></label>
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className={`${button} bg-ink text-white`}>{form.id ? 'Simpan' : '+ Tambah'}</button>
          {form.id && <button type="button" onClick={() => setForm(empty)} className={button}>Batal</button>}
        </div>
      </form>

      {loading && <p role="status">Memuat…</p>}
      {Object.entries(categories).map(([code, label]) => (
        <div key={code} className="space-y-2">
          <h3 className="font-bold">{code} {label}</h3>
          {rows.filter((r) => r.category_code === code).map((row) => (
            <div key={row.id} className={`${item} flex flex-wrap items-center justify-between gap-3`}>
              <div className="min-w-0">
                <p className="font-semibold">{row.name}</p>
                <p className="text-sm text-zinc-700">Dipakai di: {row.used_in_projects || '-'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-pressed={row.is_default_active} disabled={busy || row.is_default_active} onClick={() => run(supabase.rpc('set_default_skill', { skill_id: row.id }))} className={`${button} ${row.is_default_active ? '!opacity-100 bg-lime-folder' : ''}`}>
                  {row.is_default_active ? '● Default' : 'Jadikan default'}
                </button>
                <button type="button" onClick={() => setForm({ ...row, used_in_projects: row.used_in_projects ?? '' })} className={button}>Edit</button>
                <button type="button" disabled={busy} onClick={() => remove(row)} className={`${button} text-red-700`}>Hapus</button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}