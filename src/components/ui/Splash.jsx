import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
const curtain = 'cubic-bezier(0.76, 0, 0.24, 1)'
const bounce = 'cubic-bezier(0.34, 1.56, 0.64, 1)'
const write = 'cubic-bezier(0.45, 0, 0.25, 1)'

const EXIT = 1600 // ms: tirai mulai terbuka
const BAR_START = 400 // ms: progress mulai berjalan
const BAR_END = 1500 // ms: progress mencapai 100%

const SYNC_ID = 'splash-hero-sync'

// Aturan milik komponen ini. Hilang bersama komponen saat splash selesai.
const css = `
@keyframes splash-pop { from { opacity: 0; transform: scale(0.9) } to { opacity: 1; transform: none } }
@keyframes splash-write { from { clip-path: inset(-30% 100% -30% -5%) } to { clip-path: inset(-30% -5% -30% -5%) } }
@keyframes splash-draw { to { stroke-dashoffset: 0 } }
@keyframes splash-fade { to { opacity: 1 } }
@keyframes splash-content-out { to { opacity: 0; transform: translateY(-24px) } }
@keyframes splash-out { to { transform: translateY(-100%) } }

.splash { animation: splash-out 650ms ${curtain} ${EXIT}ms forwards; }
.splash-content { animation: splash-content-out 250ms ${ease} ${EXIT}ms forwards; }
.splash-badge { opacity: 0; animation: splash-pop 300ms ${bounce} 0ms forwards; }
.splash-title { clip-path: inset(-30% 100% -30% -5%); animation: splash-write 700ms ${write} 200ms forwards; }
.splash-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: splash-draw 500ms ${write} 600ms forwards; }
.splash-progress { opacity: 0; animation: splash-fade 200ms ease 400ms forwards; }
`

// Dipasang permanen di <head>: menahan animasi masuk Beranda sampai tirai terbuka,
// lalu memainkannya sebagai scale/fade bertahap. Sengaja tidak dilepas supaya
// animasi bawaan Beranda tidak terputar ulang setelah splash hilang.
const heroCss = `
@keyframes splash-hero-in { from { opacity: 0; transform: scale(0.96) translateY(12px) } to { opacity: 1; transform: none } }
@keyframes splash-hero-draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }

html.splash-run #beranda .stagger > *,
html.splash-run #beranda .hero-card {
  animation: splash-hero-in 700ms ${ease} calc(${EXIT}ms + var(--d, 0ms)) both;
}
html.splash-run #beranda .stagger > :nth-child(2) { --d: 90ms; }
html.splash-run #beranda .stagger > :nth-child(3) { --d: 180ms; }
html.splash-run #beranda .stagger > :nth-child(4) { --d: 270ms; }
html.splash-run #beranda .stagger > :nth-child(5) { --d: 360ms; }
html.splash-run #beranda .hero-card { --d: 120ms; }
html.splash-run #beranda .hero-underline {
  stroke-dasharray: 1;
  animation: splash-hero-draw 600ms ${ease} calc(${EXIT}ms + 500ms) both;
}
`

const corner = 'absolute h-2 w-2 bg-[#F59E0B]'

export default function Splash() {
  // Pengguna yang memilih "kurangi gerakan": langsung masuk ke Beranda
  const [visible, setVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const bar = useRef(null)
  const num = useRef(null)

  // Sebelum paint pertama: kunci scroll dan tahan animasi Beranda
  useLayoutEffect(() => {
    if (!visible) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    root.classList.add('splash-run')
    if (!document.getElementById(SYNC_ID)) {
      const style = document.createElement('style')
      style.id = SYNC_ID
      style.textContent = heroCss
      document.head.appendChild(style)
    }
    return () => { root.style.overflow = previous }
  }, [visible])

  // Progress 0% sampai 100%: bar dan angka digerakkan oleh satu perhitungan yang sama
  useEffect(() => {
    if (!visible) return
    const start = performance.now()
    let raf
    const tick = (now) => {
      const t = Math.min(Math.max((now - start - BAR_START) / (BAR_END - BAR_START), 0), 1)
      const p = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      if (num.current) num.current.textContent = `${Math.round(p * 100)}%`
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      onAnimationEnd={(e) => e.animationName === 'splash-out' && setVisible(false)}
      className="splash paper-grain fixed inset-0 z-[60] flex items-center justify-center overflow-hidden border-b-2 border-ink bg-paper dark:border-white/15 dark:bg-[#0a0a0b]"
    >
      <style>{css}</style>

      {/* Bingkai aksen tipis dengan sudut kotak kecil */}
      <div className="absolute inset-3 border border-ink/25 sm:inset-5 dark:border-white/15">
        <span className={`${corner} -left-1 -top-1`} />
        <span className={`${corner} -right-1 -top-1`} />
        <span className={`${corner} -bottom-1 -left-1`} />
        <span className={`${corner} -bottom-1 -right-1`} />
      </div>

      <div className="splash-content flex flex-col items-center gap-4 px-6 text-center">
        <p className="splash-badge rounded border-2 border-ink bg-peach-folder px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink dark:border-amber-400/30 dark:bg-amber-500/15 dark:font-medium dark:tracking-widest dark:text-amber-300">
          Daffa Abrar • 2026
        </p>

        <div className="relative">
          <h1 className="splash-title font-script text-6xl leading-tight sm:text-8xl dark:text-zinc-100">Portfolio Daffa</h1>
          <svg className="absolute -bottom-1 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round">
            <path className="splash-line" pathLength="1" d="M3 8C50 2 130 2 197 6" />
          </svg>
        </div>

        <div className="splash-progress mt-4 flex items-center gap-3">
          <div className="h-[2px] w-40 overflow-hidden bg-ink/15 sm:w-56 dark:bg-zinc-800">
            <div ref={bar} className="h-full w-full origin-left bg-ink dark:bg-amber-500" style={{ transform: 'scaleX(0)' }} />
          </div>
          <span ref={num} className="w-10 text-left font-mono text-[11px] tabular-nums dark:text-zinc-300">0%</span>
        </div>
      </div>
    </div>
  )
}