const bar = 'block rounded-full'

function Phone() {
  return (
    <div className="h-full w-24 overflow-hidden rounded-t-2xl border-2 border-b-0 border-ink bg-white p-2 shadow-[4px_0_0_#18181B]">
      <span className={`${bar} mx-auto mb-2 h-1.5 w-8 bg-ink`} />
      <span className="mb-2 block h-8 rounded bg-soft" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="mb-1.5 flex items-center gap-1.5">
          <span className="h-5 w-5 shrink-0 rounded border border-ink" />
          <span className={`${bar} h-1.5 flex-1 bg-line`} />
        </div>
      ))}
    </div>
  )
}

function Window({ services }) {
  return (
    <div className="flex h-full w-full max-w-[15rem] flex-col overflow-hidden rounded-t-lg border-2 border-b-0 border-ink bg-white shadow-[4px_0_0_#18181B]">
      <div className="flex items-center gap-1 border-b-2 border-ink px-2 py-1.5">
        {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full border border-ink" />)}
        <span className={`${bar} ml-2 h-2 flex-1 bg-soft`} />
      </div>
      {services ? (
        <div className="flex flex-1 flex-col items-center justify-center p-3">
          <span className="h-4 w-16 rounded border border-ink bg-ink" />
          <span className="h-3 w-px bg-ink" />
          <span className="h-px w-2/3 bg-ink" />
          <div className="flex w-full justify-between px-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="h-3 w-px bg-ink" />
                <span className="h-6 w-12 rounded border border-ink bg-soft" />
                <span className="h-2 w-px bg-ink" />
                <span className="h-4 w-8 rounded-[50%] border border-ink" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 gap-2 p-2">
          <div className="w-10 space-y-1.5 rounded bg-soft p-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className={`${bar} h-1.5 bg-line`} />)}
          </div>
          <div className="flex-1 space-y-2">
            <span className={`${bar} h-2 w-1/2 bg-ink`} />
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => <span key={i} className="h-8 rounded border border-line" />)}
            </div>
            <span className={`${bar} h-1.5 bg-line`} />
            <span className={`${bar} h-1.5 w-4/5 bg-line`} />
          </div>
        </div>
      )}
    </div>
  )
}

export default function ProjectCover({ project, className = 'h-52' }) {
  if (project.image) {
    return <img src={project.image} alt={`Antarmuka ${project.title}`} className={`w-full object-cover ${className}`} />
  }
  return (
    <div aria-hidden="true" className={`flex w-full shrink-0 items-end justify-center overflow-hidden px-6 pt-16 ${className} ${project.color}`}>
      {project.category === 'mobile' ? <Phone /> : <Window services={project.category === 'backend'} />}
    </div>
  )
}