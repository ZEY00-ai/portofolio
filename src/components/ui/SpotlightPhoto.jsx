import { useState } from 'react'

const imgClass = 'absolute inset-0 h-full w-full object-cover object-top'

// Simpan posisi kursor ke variabel CSS, tanpa render ulang React
function trackPointer(e) {
  const box = e.currentTarget
  const rect = box.getBoundingClientRect()
  box.style.setProperty('--mouse-x', `${e.clientX - rect.left - box.clientLeft}px`)
  box.style.setProperty('--mouse-y', `${e.clientY - rect.top - box.clientTop}px`)
}

export default function SpotlightPhoto({ sources = [], alt, className = '' }) {
  const [index, setIndex] = useState(0) // coba nama file berikutnya jika gagal dimuat

  if (index >= sources.length) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-soft font-display text-6xl text-muted ${className}`}>
        DA
      </div>
    )
  }

  return (
    <div onPointerEnter={trackPointer} onPointerMove={trackPointer} className={`spotlight relative overflow-hidden ${className}`}>
      <img src={sources[index]} alt={alt} onError={() => setIndex(index + 1)} className={`spotlight-base ${imgClass}`} />
      <img src={sources[index]} alt="" aria-hidden="true" className={`spotlight-color ${imgClass}`} />
    </div>
  )
}