import { useEffect, useState } from 'react'
import { useAsync } from '../../../hooks/useAsync.js'
import { fetchPortfolio } from '../../../services/supabaseData.js'
import Skeleton from '../../ui/Skeleton.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'

export default function Projects() {
  const { data, loading, error, reload } = useAsync(fetchPortfolio)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const projects = data?.projects ?? []
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)

  // Terima klik folder dari Beranda
  useEffect(() => {
    const onFilter = (e) => {
      setFilter(e.detail)
      setSelected(null)
      document.getElementById('proyek').scrollIntoView()
    }
    window.addEventListener('filter-projects', onFilter)
    return () => window.removeEventListener('filter-projects', onFilter)
  }, [])

  return (
    <section id="proyek" className="screen">
      <div className="container-page">
        <div className="mb-6 text-center">
          <p className="eyebrow">Karya & Arsitektur Sistem</p>
          <h2 className="font-display text-3xl uppercase tracking-wide sm:text-5xl dark:text-zinc-50">My Work Includes</h2>
        </div>

        <div role="group" aria-label="Filter proyek" className="mb-8 flex flex-wrap justify-center gap-2">
          {data?.categories.map((c) => (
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
              {c.id === 'all' ? ` (${projects.length})` : ''}
            </button>
          ))}
        </div>

        {loading && <Skeleton />}
        {error && (
          <div role="alert" className="text-center">
            <p className="mb-4">Proyek gagal dimuat.</p>
            <button type="button" onClick={reload} className="btn-primary">Coba lagi</button>
          </div>
        )}
        {!loading && !error && visible.length === 0 && (
          <p className="text-center text-muted">Belum ada proyek di kategori ini.</p>
        )}

        {!loading && (
          <div key={filter} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} number={projects.indexOf(project) + 1} onOpen={() => setSelected(project)} />
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}