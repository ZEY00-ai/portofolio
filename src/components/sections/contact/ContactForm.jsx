import { useState } from 'react'
import { insertMessage } from '../../../services/supabaseData.js'

const empty = { name: '', email: '', message: '' }
const fields = [
  { name: 'name', label: 'Nama', type: 'text', autoComplete: 'name', maxLength: 80, placeholder: 'Contoh: Budi Santoso' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 120, placeholder: 'nama@domain.com' },
  { name: 'message', label: 'Pesan', multiline: true, maxLength: 1000, placeholder: 'Ceritakan ide proyek, diskusi arsitektur, atau kolaborasi...' },
]

const feedback = {
  success: 'Pesan terkirim. Terima kasih!',
  error: 'Pesan gagal dikirim. Coba lagi.',
}

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Nama wajib diisi.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = 'Masukkan email yang valid.'
  if (v.message.trim().length < 10) errors.message = 'Pesan minimal 10 karakter.'
  return errors
}

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setStatus('idle')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    try {
      await insertMessage(values)
      setValues(empty)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-4">
      {fields.map(({ name, label, multiline, ...rest }) => {
        const Tag = multiline ? 'textarea' : 'input'
        return (
          <div key={name}>
            <label htmlFor={name} className="mb-1 block text-sm font-semibold">{label}</label>
            <Tag
              id={name}
              name={name}
              value={values[name]}
              onChange={handleChange}
              disabled={sending}
              rows={multiline ? 4 : undefined}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              className="min-h-11 w-full rounded border-2 border-ink bg-paper px-3 py-2 text-base placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 aria-[invalid=true]:border-red-700"
              {...rest}
            />
            {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
          </div>
        )
      })}

      <div>
        <div aria-hidden="true" className="flex items-start justify-end gap-1">
          <span className="-rotate-3 font-script text-3xl">Ayo ngobrol!</span>
          <svg className="mt-3 h-9 w-10" viewBox="0 0 40 36" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 5C22 2 34 12 28 31" />
            <path d="M22 25l6 7 6-8" />
          </svg>
        </div>
        <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">{sending ? 'Mengirim…' : 'Kirim Pesan'}</button>
      </div>

      <p role="status" className={`text-sm ${status === 'error' ? 'text-red-700' : 'text-zinc-700'}`}>{feedback[status]}</p>
    </form>
  )
}