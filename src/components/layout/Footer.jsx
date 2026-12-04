import { profile } from '../../data/profile.js'

const links = [
  ['#top', 'Beranda'],
  ['#about', 'Tentang'],
  ['#projects', 'Proyek'],
  ['#stack', 'Keahlian'],
]

export default function Footer() {
  return (
    <footer className="container-page">
      <div className="flex flex-col items-center gap-3 border-t border-line py-5 text-center font-mono text-[13px] text-zinc-700 lg:flex-row lg:justify-between lg:gap-6">
        <p className="lg:flex-1 lg:text-left">© {new Date().getFullYear()} {profile.name} • {profile.campus}</p>
        <nav aria-label="Navigasi footer" className="flex flex-wrap justify-center gap-x-3">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:text-accent hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <p className="lg:flex-1 lg:text-right">{profile.location}</p>
      </div>
    </footer>
  )
}