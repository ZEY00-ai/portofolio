import { useState } from 'react'
import { profile } from '../../data/profile.js'
import Reveal from '../ui/Reveal.jsx'
import { useSettings } from '../../hooks/useSettings.js'
import { useBackground } from '../../hooks/useBackground.js'

const commands = {
  whoami: [profile.name, '70% Backend • 30% Frontend', profile.location],
  campus: [profile.major, profile.campus],
  stack: [profile.highlights.join(', ')],
}

// Warna berulang untuk tiap teknologi
const dots = ['bg-[#F472B6]', 'bg-[#38BDF8]', 'bg-[#FB923C]', 'bg-[#A3E635]']

// Warna titik linimasa (dua pertama sama seperti tampilan lama)
const timelineDots = ['bg-[#FB923C]', 'bg-[#A3E635]', 'bg-[#F472B6]', 'bg-[#38BDF8]']

const focus = [
  { id: 'backend', percent: 70, label: 'Backend & API', color: 'bg-[#38BDF8]', detail: 'REST API, autentikasi multi-role, microservices Docker' },
  { id: 'frontend', percent: 30, label: 'Frontend & Mobile', color: 'bg-[#F59E0B]', detail: 'Antarmuka web dan aplikasi Flutter' },
]

// Dipakai selama tabel education di Supabase masih kosong
const fallbackEducation = [
  { id: 'sma', title: 'SMAN 1 Kamang Magek' },
  { id: 'd3', title: `D3 Sistem Informasi — ${profile.campus}`, current: true },
]

const period = (r) => (r.start_year || r.end_year ? `${r.start_year ?? '?'} – ${r.end_year ?? 'sekarang'}` : '')
const ongoing = (r) => Boolean(r.start_year) && !r.end_year

const asEducation = (r) => ({
  id: r.id,
  title: r.institution,
  sub: [r.level, r.major].filter(Boolean).join(' • '),
  period: period(r),
  current: ongoing(r),
})

const asExperience = (r) => ({
  id: r.id,
  title: r.role,
  sub: r.organization,
  period: period(r),
  note: r.description,
  current: ongoing(r),
})

const card = 'h-full rounded-lg border border-line bg-white p-4'
const cardTitle = 'eyebrow font-semibold text-zinc-700 dark:text-zinc-200'

function Terminal() {
  const [command, setCommand] = useState('whoami')

  return (
    <div className="p-4 font-mono text-xs">
      <div aria-live="polite" className="min-h-40 leading-6">
        <p className="break-all text-[#A3E635]">
          daffa@pnp:~$ <span className="font-medium text-zinc-100">{command}</span>
        </p>
        {commands[command].map((line) => <p key={line} className="text-zinc-300">{line}</p>)}
        <span aria-hidden="true" className="inline-block h-4 w-2 bg-[#fff] motion-safe:animate-pulse dark:bg-lime-400" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {Object.keys(commands).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={command === name}
            onClick={() => setCommand(name)}
            className={`min-h-11 min-w-11 rounded border px-3 ${
              command === name
                ? 'border-[#fff] bg-[#fff] font-semibold text-zinc-950 dark:border-zinc-100 dark:bg-zinc-100'
                : 'border-zinc-700 text-zinc-300 hover:border-white dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

function FocusCard() {
  const [selected, setSelected] = useState('backend')
  const current = focus.find((f) => f.id === selected)

  return (
    <div className={card}>
      <h3 className={cardTitle}>Fokus Pengembangan</h3>
      <div className="flex overflow-hidden rounded border border-ink">
        {focus.map((f) => (
          <button
            key={f.id}
            type="button"
            style={{ width: `${f.percent}%` }}
            aria-pressed={selected === f.id}
            aria-label={`${f.percent}% ${f.label}`}
            onClick={() => setSelected(f.id)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setSelected(f.id)}
            className={`h-11 min-w-11 font-mono text-xs font-semibold focus-visible:-outline-offset-4 dark:text-zinc-950 ${f.color} ${selected === f.id ? '' : 'opacity-50'}`}
          >
            {f.percent}%
          </button>
        ))}
      </div>
      <ul className="mt-2 font-mono text-xs">
        {focus.map((f) => (
          <li key={f.id} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-2 w-2 rounded-full ${f.color}`} />
            {f.percent}% {f.label}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-muted">{current.detail}</p>
      <p className="mt-2 inline-block rounded bg-soft px-2 py-0.5 font-mono text-xs text-muted">AI-Assisted Workflow</p>
    </div>
  )
}

function BackgroundCard() {
  const { education, experiences } = useBackground()
  const [tab, setTab] = useState('education')
  const hasExperience = experiences.length > 0
  const showing = hasExperience && tab === 'experience' ? 'experience' : 'education'
  const entries =
    showing === 'experience'
      ? experiences.map(asExperience)
      : education.length
        ? education.map(asEducation)
        : fallbackEducation

  return (
    <div className={card}>
      <h3 className={cardTitle}>{showing === 'experience' ? 'Pengalaman' : 'Jejak Pendidikan'}</h3>
      {hasExperience && (
        <div className="mb-3 flex gap-2">
          {[['education', 'Pendidikan'], ['experience', 'Pengalaman']].map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={showing === id}
              onClick={() => setTab(id)}
              className={`min-h-11 min-w-11 rounded border px-3 font-mono text-xs ${
                showing === id
                  ? 'border-ink bg-ink text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border-line hover:border-ink dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <ol className="ml-1.5 space-y-4 border-l-2 border-dashed border-line pl-4 text-sm">
        {entries.map((e, i) => (
          <li key={e.id} className={`relative ${e.current ? 'font-semibold' : ''}`}>
            <span aria-hidden="true" className={`absolute -left-[23px] top-1 h-3 w-3 rounded-full border-2 border-ink ${timelineDots[i % timelineDots.length]}`} />
            {e.title}
            {e.sub && <span className="block font-normal text-muted">{e.sub}</span>}
            {e.period && <span className="block font-mono text-xs font-normal text-muted">{e.period}</span>}
            {e.note && <span className="mt-1 block font-normal text-muted">{e.note}</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function About() {
  const { bio } = useSettings()
  return (
    <section id="tentang" className="screen">
      <div className="container-page grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-5">
          <div className="rounded-xl bg-ink shadow-[6px_6px_0_#D4D4D8] dark:border dark:border-white/10 dark:bg-[#111114] dark:shadow-[0_16px_40px_rgb(0_0_0/0.5)]">
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <span className="font-mono text-xs text-zinc-300 dark:text-zinc-400">{profile.websiteLabel}</span>
              <span className="w-8" />
            </div>
            <Terminal />
            <div className="mx-4 flex flex-wrap justify-between gap-2 border-t border-zinc-800 py-3 font-mono text-xs">
              <span className="text-zinc-300 dark:text-zinc-400">PSDKU Tanah Datar</span>
              <span className="text-lime-folder dark:text-lime-400">System Builder</span>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0 lg:col-span-7">
          <Reveal delay={0.12}>
            <h2 className="mb-4 font-script text-5xl sm:text-6xl">
              Hi, I'm{' '}
              <span className="relative inline-block">
                Daffa!
                <svg aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 120 12" preserveAspectRatio="none" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
                  <path d="M3 8C35 2 80 2 117 6" />
                </svg>
              </span>
            </h2>
            <p className="mb-3 text-base leading-7 lg:text-sm lg:leading-6">{bio[0]}</p>
            <p className="mb-4 text-base leading-7 text-muted lg:text-sm lg:leading-6">{bio[1]}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="flex flex-wrap gap-1 rounded-lg bg-ink p-2 font-mono text-xs uppercase tracking-wider text-white dark:gap-2 dark:rounded-xl dark:border dark:border-white/[0.08] dark:bg-[#121215] dark:text-zinc-200">
              {profile.highlights.map((tech, i) => (
                <li key={tech} className="flex min-h-11 items-center gap-2 rounded px-2.5 hover:bg-white/10 hover:shadow-[0_0_12px_rgb(255_255_255/0.35)] motion-safe:transition motion-safe:hover:-translate-y-1 dark:rounded-lg dark:border dark:border-white/[0.06] dark:bg-white/[0.03] dark:px-3 dark:hover:border-white/20 dark:hover:shadow-none">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dots[i % dots.length]}`} />
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-4 grid gap-4 sm:grid-cols-2" delay={0.36}>
            <FocusCard />
            <BackgroundCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}