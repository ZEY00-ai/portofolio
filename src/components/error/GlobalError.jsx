import ErrorBoundary from './ErrorBoundary.jsx'

const palettes = {
  light: {
    '--bg': '#FAFAFA', '--fg': '#09090B', '--muted': '#52525B', '--card': '#FFFFFF',
    '--btn': '#09090B', '--on-btn': '#FFFFFF', '--edge': '#09090B',
    '--shadow': '#18181B', '--shadow2': '#18181B',
  },
  dark: {
    '--bg': '#0A0A0B', '--fg': '#F4F4F5', '--muted': '#A1A1AA', '--card': '#18181B',
    '--btn': '#F4F4F5', '--on-btn': '#09090B', '--edge': '#F4F4F5',
    '--shadow': '#F472B6', '--shadow2': 'rgba(255,255,255,0.25)',
  },
}

const css = `
.ge{min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:4rem 1.5rem;background:var(--bg);color:var(--fg);font-family:ui-sans-serif,system-ui,sans-serif;text-align:center}
.ge-in{max-width:32rem}
.ge-badge{display:inline-block;margin-bottom:1.5rem;padding:.375rem .75rem;border:2px solid var(--edge);border-radius:999px;background:#FBCFE8;color:#09090B;font:600 13px ui-monospace,monospace}
.ge-code{margin:0;font-size:clamp(4.5rem,18vw,8rem);font-weight:800;line-height:1;letter-spacing:-.03em}
.ge-p{margin:1rem 0 2rem;color:var(--muted);line-height:1.7}
.ge-actions{display:flex;flex-wrap:wrap;gap:1rem;justify-content:center}
.ge-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.75rem 1.5rem;border:2px solid var(--edge);border-radius:6px;background:var(--btn);color:var(--on-btn);box-shadow:4px 4px 0 var(--shadow);font:600 14px ui-sans-serif,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;text-decoration:none;cursor:pointer;transition:transform .15s,box-shadow .15s}
.ge-btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--shadow)}
.ge-btn:active{transform:translate(4px,4px);box-shadow:none}
.ge-btn.alt{background:var(--card);color:var(--fg);box-shadow:4px 4px 0 var(--shadow2)}
.ge-btn.alt:hover{box-shadow:2px 2px 0 var(--shadow2)}
@media (prefers-reduced-motion:reduce){.ge-btn{transition:none}}
`

function isDark() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function Fallback({ reset }) {
  return (
    <main className="ge" style={palettes[isDark() ? 'dark' : 'light']}>
      <style>{css}</style>
      <div className="ge-in">
        <p className="ge-badge">Critical error</p>
        <h1 className="ge-code">500</h1>
        <p className="ge-p" role="alert">
          Terjadi kendala serius pada aplikasi. Coba muat ulang, atau kembali ke beranda.
        </p>
        <div className="ge-actions">
          <button type="button" className="ge-btn" onClick={reset}>Coba Lagi (Reset)</button>
          <a href="/" className="ge-btn alt">← Kembali ke Beranda</a>
        </div>
      </div>
    </main>
  )
}

export default function GlobalError({ children }) {
  return (
    <ErrorBoundary fallback={({ reset }) => <Fallback reset={reset} />}>
      {children}
    </ErrorBoundary>
  )
}