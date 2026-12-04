import { useEffect, useRef, useState } from 'react'
import ProjectCover from './ProjectCover.jsx'

const css = `
.project-dialog[open] { animation: modal-in .25s ease-out; }
.project-dialog[open]::backdrop { animation: backdrop-in .25s ease-out; }
.project-dialog.is-closing { animation: modal-out .18s ease-in forwards; }
.project-dialog.is-closing::backdrop { animation: backdrop-in .18s ease-in reverse forwards; }
@keyframes modal-in { from { opacity: 0; transform: translateY(24px) scale(.96); } }
@keyframes modal-out { to { opacity: 0; transform: translateY(16px) scale(.97); } }
@keyframes backdrop-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .project-dialog, .project-dialog::backdrop { animation-duration: 1ms !important; }
}
`

// Elemen <dialog> bawaan: fokus terkunci, Esc ditangani lewat onCancel
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  const timer = useRef(null)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
    if (project) document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      clearTimeout(timer.current)
      timer.current = null
      setClosing(false)
    }
  }, [project])

  const requestClose = () => {
    if (timer.current) return
    setClosing(true)
    timer.current = setTimeout(onClose, 180)
  }

  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); requestClose() }}
      onClose={() => { if (project && !ref.current.open) onClose() }}
      onClick={(e) => e.target === ref.current && requestClose()}
      aria-labelledby="project-title"
      className={`project-dialog m-auto max-h-[85svh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border-2 border-ink bg-white p-0 shadow-[8px_8px_0_#18181B] backdrop:bg-ink/60 ${closing ? 'is-closing' : ''}`}
    >
      <style>{css}</style>
      {project && (
        <div>
          <div className="sticky top-0 z-10 h-0">
            <button
              type="button"
              onClick={requestClose}
              aria-label="Tutup detail proyek"
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded border-2 border-ink bg-white font-bold hover:bg-ink hover:text-white"
            >
              ✕
            </button>
          </div>
          <ProjectCover project={project} />
          <div className="p-6">
            <h3 id="project-title" className="text-xl font-bold">{project.title}</h3>
            <p className="mb-4 text-sm text-muted">{project.subtitle}</p>
            <p className="mb-5 leading-7">{project.summary}</p>

            <p className="eyebrow">Arsitektur Sistem</p>
            <p className="mb-5 text-sm leading-6 text-muted">{project.architecture}</p>

            <p className="eyebrow">Alur Data / Database</p>
            <ol className="mb-5 list-decimal space-y-1 pl-5 text-sm leading-6 text-muted">
              {project.dataFlow?.map((step) => <li key={step}>{step}</li>)}
            </ol>

            <p className="eyebrow">Tech Stack</p>
            <ul className="mb-6 flex flex-wrap gap-1.5">
              {project.tags.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>

            <div className="flex flex-wrap gap-3">
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-primary">↗ Repositori</a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">↗ Demo</a>
              )}
              {!project.repo && !project.demo && (
                <p className="text-sm text-muted">Tautan repositori dan demo belum tersedia.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}