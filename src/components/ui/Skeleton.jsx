export default function Skeleton({ count = 3, className = 'grid gap-6 md:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div role="status" aria-label="Memuat data" className={className}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-lg border border-line bg-white motion-safe:animate-pulse">
          <div className="h-40 bg-soft" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-2/3 rounded bg-line" />
            <div className="h-3 rounded bg-soft" />
            <div className="h-3 w-4/5 rounded bg-soft" />
          </div>
        </div>
      ))}
    </div>
  )
}