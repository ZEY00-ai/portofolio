import { profile } from '../../data/profile.js'

const links = [
  ['#beranda', 'Beranda'],
  ['#tentang', 'Tentang'],
  ['#proyek', 'Proyek'],
  ['#keahlian', 'Keahlian'],
  ['#sertifikat', 'Sertifikat'],
]

const linkClass = 'inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:text-accent hover:underline dark:hover:text-zinc-200'

export default function Footer() {
  return (
    <footer className="container-page">
      <div className="flex flex-col items-center gap-3 border-t border-line py-5 text-center font-mono text-[13px] text-zinc-700 lg:flex-row lg:justify-between lg:gap-6 dark:text-zinc-400">
        <p className="lg:flex-1 lg:text-left">© {new Date().getFullYear()} {profile.name} • {profile.campus}</p>
        <nav aria-label="Navigasi footer" className="flex flex-wrap justify-center gap-x-3">
          {links.map(([href, label]) => (
            <a key={href} href={href} className={linkClass}>
              {label}
            </a>
          ))}
          <a href="https://daffachronicle.vercel.app/" target="_blank" rel="noopener noreferrer" className={`chronicle-foot ${linkClass} gap-1`}>
            Chronicle
            <span className="chronicle-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>
        <p className="lg:flex-1 lg:text-right">{profile.location}</p>
      </div>
    </footer>
  )
}