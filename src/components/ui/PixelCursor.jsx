export default function PixelCursor({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`pointer-events-none h-10 w-10 drop-shadow-md ${className}`}>
      <path d="M9 2h2v7h2V7h2v2h2V8h2v2h2v6l-2 5H9l-4-6 1-2h3z" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
    </svg>
  )
}