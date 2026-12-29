import { useEffect, useState } from 'react'

export default function PhotoLoading({ sources, children }) {
  const [status, setStatus] = useState('loading') // loading | done | error

  // bisa menerima satu string, array, atau object berisi path foto
  const list = typeof sources === 'string' ? [sources] : Object.values(sources ?? {})
  const key = list.filter((item) => typeof item === 'string').join('|')

  useEffect(() => {
    let active = true
    setStatus('loading')

    const requests = key.split('|').filter(Boolean).map(
      (src) =>
        new Promise((resolve, reject) => {
          const img = new Image()
          img.onload = resolve
          img.onerror = reject
          img.src = src
        }),
    )

    Promise.any(requests)
      .then(() => active && setStatus('done'))
      .catch(() => active && setStatus('error'))

    return () => {
      active = false
    }
  }, [key])

  return (
    <div className="relative">
      {children}

      {status !== 'done' && (
        <div role="status" className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-lg bg-neutral-200 font-mono text-xs font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
          {status === 'error' ? (
            <span>Foto gagal dimuat</span>
          ) : (
            <>
              <span className="h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent" />
              <span className="animate-pulse">Memuat foto...</span>
            </>
          )}
        </div>
      )}
    </div>
  )
}