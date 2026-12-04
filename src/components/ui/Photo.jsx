import { useState } from 'react'

export default function Photo({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-soft font-display text-6xl text-muted ${className}`}>
        DA
      </div>
    )
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover object-top ${className}`} />
}