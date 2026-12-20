import { useEffect, useRef, useState } from 'react'
import { useAsync } from '../../hooks/useAsync.js'
import { getCertificates } from '../../services/certificates.js'
import Reveal from '../ui/Reveal.jsx'
import Skeleton from '../ui/Skeleton.jsx'

const colorClass = {
  pink: 'bg-pink-folder',
  sky: 'bg-sky-folder',
  peach: 'bg-peach-folder',
  lime: 'bg-lime-folder',
}

// "2026-03" → "Mar 2026"; "2026" → "2026"
function formatDate(value) {
  if (!value) return ''
  const [year, month] = String(value).split('-')
  if (!month) return year
  const d = new Date(Number(year), Number(month) - 1, 1)
  return Number.isNaN(d.getTime())
    ? String(value)
    : d.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })
}

const btn =
  'inline-flex min-h-11 items-center justify-center gap-1.5 rounded border-2 border-ink px-3 text-xs font-semibold uppercase tracking-wider transition-colors dark:!border-zinc-700'

function Placeholder({ color }) {
  return (
    <div className={`flex h-full w-full items-center justify-center ${colorClass[color] ?? colorClass.lime}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-zinc-950/70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5" />
        <path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" />
      </svg>
    </div>
  )
}

function CertificateCard({ cert, category, onPreview }) {
  return (
    <article className="fade-up flex min-w-0 flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition hover:border-ink hover:shadow-[4px_4px_0_#18181B] dark:!border-zinc-800/80 dark:!bg-[#121215] dark:hover:!border-zinc-400 dark:hover:shadow-[4px_4px_0_rgb(255_255_255/0.25)]">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-zinc-200 dark:!border-zinc-800/80">
        {cert.imageUrl ? (
          <img src={cert.imageUrl} alt={`Sertifikat ${cert.title}`} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <Placeholder color={category.color} />
        )}
        {cert.sample && (
          <span className="absolute right-3 top-3 rounded border border-white/15 bg-zinc-950/90 px-2 py-1 font-mono text-[11px] text-zinc-100">
            Contoh
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className={`mb-3 self-start rounded px-2.5 py-0.5 font-mono text-xs font-semibold !text-zinc-950 ${colorClass[category.color] ?? colorClass.lime}`}>
          {category.label}
        </span>
        <h3 className="font-bold uppercase leading-snug dark:text-zinc-100">{cert.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {cert.issuer}
          {cert.date && <> • {formatDate(cert.date)}</>}
        </p>
        {cert.credentialId && (
          <p className="mt-3 break-all font-mono text-xs text-muted">ID: {cert.credentialId}</p>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <button
            type="button"
            onClick={(e) => onPreview(cert, e.currentTarget)}
            className={`${btn} bg-ink text-white hover:opacity-90 dark:!border-zinc-100 dark:!bg-zinc-100 dark:!text-zinc-950`}
          >
            Preview
          </button>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} bg-white text-ink hover:bg-soft dark:!bg-zinc-900 dark:!text-zinc-200 dark:hover:!border-zinc-500`}
            >
              Verifikasi ↗<span className="sr-only"> (buka di tab baru)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Lightbox({ cert, category, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!cert) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      root.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [cert, onClose])

  if (!cert) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau sertifikat ${cert.title}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border-2 border-zinc-950 bg-white shadow-[6px_6px_0_#18181B] dark:!border-zinc-700 dark:!bg-[#121215] dark:shadow-[0_16px_40px_rgb(0_0_0/0.6)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:!border-zinc-800">
          <div className="min-w-0">
            <p className="truncate font-bold uppercase dark:text-zinc-100">{cert.title}</p>
            <p className="truncate font-mono text-xs text-muted">{cert.issuer}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-300 hover:bg-zinc-100 dark:!border-zinc-700 dark:text-zinc-100 dark:hover:!bg-zinc-800"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-zinc-100 dark:!bg-zinc-950">
          {cert.imageUrl ? (
            <img src={cert.imageUrl} alt={`Sertifikat ${cert.title}`} className="mx-auto max-h-[70dvh] w-auto max-w-full object-contain" />
          ) : (
            <div className="aspect-[4/3] w-full"><Placeholder color={category.color} /></div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-4 py-3 dark:!border-zinc-800">
          <p className="break-all font-mono text-xs text-muted">
            {cert.credentialId ? `ID: ${cert.credentialId}` : 'Tanpa ID kredensial'}
          </p>
          <div className="flex gap-2">
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-white text-ink dark:!bg-zinc-900 dark:!text-zinc-200`}
              >
                Verifikasi ↗<span className="sr-only"> (buka di tab baru)</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className={`${btn} bg-ink text-white dark:!border-zinc-100 dark:!bg-zinc-100 dark:!text-zinc-950`}
            >
              Tutup (Esc)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  const { data, loading, error, reload } = useAsync(getCertificates)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const opener = useRef(null)

  const categories = data?.categories ?? []
  const certs = data?.certificates ?? []
  const visible = certs.filter((c) => filter === 'all' || c.category === filter)
  const categoryOf = (id) =>
    categories.find((c) => c.id === id) ?? { label: 'Tanpa kategori', color: 'lime' }

  const open = (cert, trigger) => {
    opener.current = trigger
    setSelected(cert)
  }
  const close = () => {
    setSelected(null)
    opener.current?.focus()
  }

  return (
    <section id="sertifikat" className="screen">
      <div className="container-page">
        <div className="mb-6 text-center">
          <p className="eyebrow dark:!text-zinc-400">Kredensial & Sertifikasi</p>
          <div className="relative inline-block">
            <h2 className="font-display text-3xl uppercase tracking-wide sm:text-5xl dark:text-zinc-100">
              Certificates & Badges
            </h2>
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-7 -rotate-6 font-script text-3xl text-amber-600 sm:-right-10 sm:text-4xl dark:!text-amber-400"
            >
              Terverifikasi
            </span>
          </div>
        </div>

        <div role="group" aria-label="Filter sertifikat" className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`min-h-11 min-w-11 rounded border px-4 py-2 text-xs font-semibold transition-colors ${
                filter === c.id
                  ? 'border-ink bg-ink text-white dark:!border-zinc-100 dark:!bg-zinc-100 dark:!text-zinc-950'
                  : 'border-line bg-white text-muted hover:text-ink dark:hover:!border-zinc-500 dark:hover:!text-zinc-100'
              }`}
            >
              {c.label}
              {c.id === 'all' ? ` (${certs.length})` : ''}
            </button>
          ))}
        </div>

        {loading && <Skeleton count={3} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" />}
        {error && (
          <div role="alert" className="text-center">
            <p className="mb-4">Sertifikat gagal dimuat.</p>
            <button type="button" onClick={reload} className="btn-primary">Coba lagi</button>
          </div>
        )}
        {!loading && !error && visible.length === 0 && (
          <p className="text-center text-muted">Belum ada sertifikat di kategori ini.</p>
        )}

        {!loading && !error && (
          <Reveal>
            <div key={filter} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((cert) => (
                <CertificateCard key={cert.id} cert={cert} category={categoryOf(cert.category)} onPreview={open} />
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <Lightbox cert={selected} category={categoryOf(selected?.category)} onClose={close} />
    </section>
  )
}