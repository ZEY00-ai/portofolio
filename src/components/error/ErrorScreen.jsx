import { profile } from '../../data/profile.js'

// Ubah ke false kalau pesan error tidak boleh tampil di produksi
const SHOW_MESSAGE = true

const variants = {
  notFound: {
    code: '404',
    script: 'Oops, tersesat?',
    badge: 'Halaman tidak ditemukan',
    badgeColor: 'bg-[#BEF264]',
    description:
      'Alamat yang kamu tuju tidak terdaftar di sistem. Mungkin salah ketik, atau halamannya sudah dipindahkan.',
  },
  error: {
    code: '500',
    script: 'Sistem terganggu',
    badge: 'Runtime error',
    badgeColor: 'bg-[#FBCFE8]',
    description:
      'Terjadi kendala tak terduga saat memuat halaman ini. Coba muat ulang, atau kembali ke beranda.',
  },
}

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-2 px-6 py-3 text-sm font-semibold uppercase tracking-wider transition motion-reduce:transition-none'

const primary = `${base} border-zinc-950 bg-zinc-950 text-white shadow-[4px_4px_0_#18181b] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#18181b] active:translate-x-1 active:translate-y-1 active:shadow-none dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:shadow-[4px_4px_0_#f472b6] dark:hover:shadow-[2px_2px_0_#f472b6] dark:active:shadow-none`

const secondary = `${base} border-zinc-950 bg-[#fff] text-zinc-950 shadow-[4px_4px_0_#18181b] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#18181b] active:translate-x-1 active:translate-y-1 active:shadow-none dark:border-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:shadow-[4px_4px_0_rgb(255_255_255/0.25)] dark:hover:shadow-[2px_2px_0_rgb(255_255_255/0.25)] dark:active:shadow-none`

function Terminal({ command, lines }) {
  return (
    <div className="mx-auto mt-8 w-full max-w-md overflow-hidden rounded-xl border border-zinc-200 bg-[#fff] text-left shadow-[4px_4px_0_#D4D4D8] dark:border-zinc-800 dark:bg-[#111114] dark:shadow-[0_16px_40px_rgb(0_0_0/0.5)]">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-amber-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">{profile.websiteLabel}</span>
        <span className="w-8" aria-hidden="true" />
      </div>
      <div className="p-4 font-mono text-xs leading-6">
        <p className="break-all text-lime-700 dark:text-lime-400">
          $ <span className="font-medium text-zinc-950 dark:text-zinc-100">{command}</span>
        </p>
        {lines.map((line, i) => (
          <p
            key={line}
            className={`break-words ${i === 0 ? 'font-medium text-zinc-950 dark:text-zinc-100' : 'text-zinc-700 dark:text-zinc-300'}`}
          >
            {line}
          </p>
        ))}
        <span
          aria-hidden="true"
          className="mt-1 inline-block h-4 w-2 bg-zinc-950 dark:bg-lime-400 motion-safe:animate-pulse"
        />
      </div>
    </div>
  )
}

export default function ErrorScreen({ variant = 'error', message, onReset }) {
  const v = variants[variant]
  const isNotFound = variant === 'notFound'
  const path = (typeof window !== 'undefined' ? window.location.pathname : '/').slice(0, 60)
  const shortMessage =
    SHOW_MESSAGE && message ? String(message).split('\n')[0].slice(0, 140) : ''

  const command = isNotFound ? `curl -I ${path}` : 'systemctl status app-runtime'
  const lines = isNotFound
    ? ['HTTP/1.1 404 Not Found', 'Route tidak terdaftar di sistem.']
    : [
        'ERR_RUNTIME_EXCEPTION',
        'Terjadi kendala tak terduga pada proses.',
        shortMessage && `detail: ${shortMessage}`,
      ].filter(Boolean)

  return (
    <main className="dot-grid hero-grain relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden px-6 py-16">
      {/* Coretan editorial, sama seperti Beranda */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="1.5"
      >
        <path className="dark:opacity-60" d="M-20 120C180 40 300 180 480 70" stroke="#38BDF8" vectorEffect="non-scaling-stroke" />
        <path className="dark:opacity-60" d="M900 760c140-110 300 20 560-120" stroke="#FB923C" vectorEffect="non-scaling-stroke" />
        <path className="dark:opacity-30" d="M1300 60l60 60M1360 60l-60 60" stroke="#F472B6" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <p
          className={`mb-6 inline-flex items-center gap-2 rounded-full border-2 border-zinc-950 px-3 py-1.5 font-mono text-[13px] font-semibold text-zinc-950 dark:border-white/30 ${v.badgeColor}`}
        >
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-zinc-950" />
          {v.badge}
        </p>

        <p aria-hidden="true" className="-rotate-3 font-script text-4xl text-zinc-800 dark:text-zinc-200 sm:text-5xl">
          {v.script}
        </p>
        <h1 className="font-display text-7xl font-extrabold leading-none tracking-tight text-zinc-950 dark:text-zinc-100 md:text-9xl">
          {v.code}
          <span className="sr-only">: {v.badge}</span>
        </h1>

        <p
          role={isNotFound ? undefined : 'alert'}
          className="mt-4 max-w-md text-base leading-7 text-zinc-600 dark:text-zinc-400"
        >
          {v.description}
        </p>

        <Terminal command={command} lines={lines} />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {isNotFound ? (
            <>
              <a href="/" className={primary}>← Kembali ke Beranda</a>
              <a href="/#proyek" className={secondary}>Lihat Proyek</a>
            </>
          ) : (
            <>
              <button type="button" onClick={onReset} className={primary}>Coba Lagi (Reset)</button>
              <a href="/" className={secondary}>← Kembali ke Beranda</a>
            </>
          )}
        </div>
      </div>
    </main>
  )
}