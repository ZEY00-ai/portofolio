import { useEffect, useRef } from 'react'
import Folder from './ui/Folder.jsx'

const TILT = -14          // kemiringan orbit (derajat)
const RY = 75             // ketebalan elips (px), makin kecil makin pipih
const CENTER = 0.6        // tinggi pusat orbit (0 = atas kartu, 1 = bawah)
const DURATION = 22000    // satu putaran (ms)

export default function OrbitingFolders({ folders, onSelect, children }) {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const card = root.querySelector('[data-orbit-card]')
    const slots = root.querySelectorAll('.orbit-slot')
    const paths = root.querySelectorAll('.orbit-path')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cos = Math.cos((TILT * Math.PI) / 180)
    const sin = Math.sin((TILT * Math.PI) / 180)
    let progress = 0
    let last = performance.now()
    let frame

    const tick = (now) => {
      const paused = root.querySelector(
        '[data-orbit-card]:hover, .orbit-slot > *:hover, .orbit-slot > *:focus-visible'
      )
      if (!paused && !reduced.matches) progress += (now - last) / DURATION
      last = now

      const rx = Math.min(card.offsetWidth / 2 + 32, document.documentElement.clientWidth / 2 - 48)
      const cy = card.offsetHeight * CENTER

      paths.forEach((path) => {
        path.style.top = `${cy}px`
        path.style.width = `${rx * 2}px`
        path.style.height = `${RY * 2}px`
        path.style.rotate = `${TILT}deg`
      })

      slots.forEach((slot, i) => {
        // Tanpa animasi: semua folder diam di bagian yang terlihat
        const t = reduced.matches ? (i * Math.PI) / 3 : (progress + i / slots.length) * Math.PI * 2
        const x = rx * Math.cos(t) * cos - RY * Math.sin(t) * sin
        const y = rx * Math.cos(t) * sin + RY * Math.sin(t) * cos
        const depth = Math.sin(t) // positif = depan

        slot.style.top = `${cy}px`
        slot.style.translate = `${x}px ${y}px`
        slot.style.zIndex = depth >= -0.01 ? 30 : 10
        slot.style.scale = 0.9 + depth * 0.1
      })

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div ref={rootRef} className="relative isolate">
      <div aria-hidden="true" className="orbit-path z-0" />
      {folders.map(({ category, ...folder }) => (
        <div key={folder.label} className="orbit-slot">
          <Folder {...folder} rotate={0} className="" onClick={() => onSelect(category)} />
        </div>
      ))}
      <div data-orbit-card className="relative z-20">{children}</div>
      {/* Separuh garis orbit bagian depan */}
      <div aria-hidden="true" className="orbit-path orbit-path-front z-[25]" />
    </div>
  )
}