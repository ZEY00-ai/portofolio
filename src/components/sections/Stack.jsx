import { useState } from 'react'
import { useAsync } from '../../hooks/useAsync.js'
import { fetchSkills } from '../../services/supabaseData.js'
import Reveal from '../ui/Reveal.jsx'
import Skeleton from '../ui/Skeleton.jsx'

const accents = [
  { badge: 'bg-[#F9A8D4]', card: 'hover:border-[#EC4899] focus-within:border-[#EC4899] dark:hover:!border-[#EC4899] dark:focus-within:!border-[#EC4899]', active: 'border-[#EC4899] bg-[#FCE7F3]', dot: 'bg-[#EC4899]' },
  { badge: 'bg-[#7DD3FC]', card: 'hover:border-[#0EA5E9] focus-within:border-[#0EA5E9] dark:hover:!border-[#0EA5E9] dark:focus-within:!border-[#0EA5E9]', active: 'border-[#0EA5E9] bg-[#E0F2FE]', dot: 'bg-[#0EA5E9]' },
  { badge: 'bg-[#FDBA74]', card: 'hover:border-[#F97316] focus-within:border-[#F97316] dark:hover:!border-[#F97316] dark:focus-within:!border-[#F97316]', active: 'border-[#F97316] bg-[#FFEDD5]', dot: 'bg-[#F97316]' },
  { badge: 'bg-[#BEF264]', card: 'hover:border-[#65A30D] focus-within:border-[#65A30D] dark:hover:!border-[#65A30D] dark:focus-within:!border-[#65A30D]', active: 'border-[#65A30D] bg-[#ECFCCB]', dot: 'bg-[#65A30D]' },
]

const spring = 'motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)]'

const describe = (item) =>
  item.usedIn
    ? <><span className="font-semibold">Dipakai di:</span> {item.usedIn}</>
    : 'Belum ditautkan ke proyek di portofolio ini.'

function StackCard({ group, number, accent }) {
  const [picked, setPicked] = useState(group.initial ?? null)
  const [hovered, setHovered] = useState(null)
  // Tanpa `initial` (data bawaan), pakai default per kartu
  const fallback = ['PHP (Laravel, CodeIgniter 4)', 'Flutter & Dart', 'Supabase', 'Docker & Docker Compose'][number - 1]
  const current = hovered ?? picked ?? fallback

  return (
    <div className={`flex h-full min-w-0 flex-col rounded-lg border-2 border-line bg-white p-4 hover:shadow-[4px_4px_0_#18181B] motion-safe:hover:-translate-y-1 sm:p-5 dark:!border-zinc-800/80 dark:!bg-[#121215] dark:hover:shadow-[4px_4px_0_rgb(255_255_255/0.18)] ${spring} ${accent.card}`}>
      <span className={`mb-3 self-start rounded border border-ink px-2.5 py-0.5 font-mono text-xs font-bold text-ink !text-zinc-950 dark:!border-zinc-950 ${accent.badge}`}>0{number}</span>
      <h3 className="mb-3 text-lg font-bold dark:text-zinc-100">{group.label}</h3>

      <ul className="mb-3 space-y-2">
        {group.items.map(({ name }) => {
          const active = current === name
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setPicked(name)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(name)}
                onPointerLeave={() => setHovered(null)}
                className={`group flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded border px-3 py-2 text-left text-[15px] font-medium text-ink motion-safe:hover:-translate-y-0.5 ${spring} ${
                  active
                    ? `${accent.active} !text-zinc-950 font-semibold`
                    : 'border-line bg-white hover:border-ink dark:!border-zinc-800 dark:!bg-zinc-900/90 dark:!text-zinc-200 dark:hover:!border-zinc-600'
                }`}
              >
                <span className="min-w-0 break-words">{name}</span>
                <span aria-hidden="true" className="flex w-4 shrink-0 justify-center">
                  {active ? <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} /> : <span className="text-zinc-500 group-hover:text-ink dark:group-hover:text-zinc-100">→</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div aria-live="polite" className={`mt-auto grid min-h-[68px] items-center rounded border px-2.5 py-2 text-sm leading-6 text-zinc-700 dark:text-zinc-950 ${accent.active}`}>
        {group.items.map((item) => (
          <p key={item.name} className={`col-start-1 row-start-1 ${current === item.name ? '' : 'invisible'}`}>{describe(item)}</p>
        ))}
      </div>
    </div>
  )
}

function Note() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -top-12 right-2 flex items-start gap-1">
      <span className="-rotate-3 font-script text-3xl text-ink dark:!text-zinc-300">Fokus utama 70%</span>
      <svg className="mt-4 h-9 w-10 dark:stroke-zinc-300" viewBox="0 0 40 36" fill="none" stroke="#18181B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5C22 2 34 12 28 31" />
        <path d="M22 25l6 7 6-8" />
      </svg>
    </div>
  )
}

export default function Stack() {
  const { data, loading, error, reload } = useAsync(fetchSkills)

  return (
    <section
      id="keahlian"
      className="screen hero-grain isolate bg-soft/60 dark:!bg-transparent dark:[background-image:radial-gradient(#27272a_1px,transparent_1px)] dark:[background-size:24px_24px]"
    >
      <div className="container-page">
        <p className="eyebrow dark:!text-zinc-400">Tech Stack Matrix</p>
        <h2 className="font-display text-3xl uppercase tracking-wide sm:text-4xl dark:text-zinc-100">Alat & Teknologi Utama</h2>

        {loading && <Skeleton count={4} className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4" />}
        {error && (
          <div role="alert" className="mt-8">
            <p className="mb-4">Keahlian gagal dimuat.</p>
            <button type="button" onClick={reload} className="btn-primary">Coba lagi</button>
          </div>
        )}
        {!loading && data && (
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {data.map((group, i) => (
              <Reveal key={group.label} delay={i * 0.08} className="relative min-w-0">
                {i === 0 && <Note />}
                <StackCard group={group} number={i + 1} accent={accents[i]} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}