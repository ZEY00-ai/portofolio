import { profile } from '../../../data/profile.js'
import Folder from '../../ui/Folder.jsx'
import PixelCursor from '../../ui/PixelCursor.jsx'
import SpotlightPhoto from '../../ui/SpotlightPhoto.jsx'

const folders = [
  { label: '01_LARAVEL', category: 'fullstack', color: '#F472B6', rotate: -6, delay: 0.5, className: 'left-0 -top-2 sm:-left-6' },
  { label: '02_FLUTTER', category: 'mobile', color: '#38BDF8', rotate: 6, delay: 0.6, className: 'right-0 -top-1 sm:-right-6' },
  { label: '03_DOCKER', category: 'backend', color: '#FB923C', rotate: 6, delay: 0.7, className: 'bottom-28 left-0 sm:-left-6' },
  { label: '04_NEXTJS', category: 'fullstack', color: '#A3E635', rotate: -6, delay: 0.8, className: 'bottom-28 right-0 sm:-right-6' },
]

// Diterima oleh Projects.jsx
const showProjects = (category) =>
  window.dispatchEvent(new CustomEvent('filter-projects', { detail: category }))

export default function PortraitCard() {
  return (
    <div className="relative w-full max-w-[360px] px-4 py-6">
      {folders.map(({ category, ...folder }) => (
        <Folder key={folder.label} {...folder} onClick={() => showProjects(category)} />
      ))}

      {/* Petunjuk, hanya tampil di perangkat dengan kursor */}
      <div aria-hidden="true" className="photo-hint">
        <span className="-rotate-3 font-script text-2xl leading-none">Arahkan kursor →</span>
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 5c9-2 15 3 13 14" />
          <path d="M11 15l5 5 4-6" />
        </svg>
      </div>

      <div className="rounded-xl border-2 border-ink bg-white p-3 shadow-[6px_6px_0_#18181B] dark:shadow-[6px_6px_0_rgb(255_255_255/0.18)]">
        <SpotlightPhoto sources={profile.photos} alt={`Potret ${profile.name}`} className="photo-frame h-64 w-full rounded-lg border border-line sm:h-[min(46svh,380px)]" />
        <div className="flex items-center justify-between gap-2 px-1 pt-3">
          <div className="min-w-0">
            <p className="font-bold uppercase tracking-wide">{profile.name}</p>
            <p className="font-mono text-xs text-muted">Politeknik Negeri Padang • D3 Sistem Informasi</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-[#DBEAFE] px-2.5 py-1 font-mono text-xs font-medium text-ink transition hover:-translate-y-0.5 hover:bg-[#A3E635] motion-reduce:transition-none dark:!border-emerald-500/30 dark:bg-emerald-950/90 dark:text-emerald-300 dark:hover:bg-lime-400 dark:hover:text-zinc-950">
            <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_6px_2px_#4ADE80] motion-safe:animate-pulse dark:bg-emerald-400" />
            2026
          </span>
        </div>
      </div>
      <PixelCursor className="absolute bottom-2 right-2 z-30" />
    </div>
  )
}