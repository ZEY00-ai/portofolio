export default function Folder({ color, label, rotate, className, delay = 0, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Lihat proyek terkait ${label.split('_')[1]}`}
      style={{ animationDelay: `${delay}s` }}
      className={`folder pop-in absolute z-20 cursor-pointer rounded ${className}`}
    >
      <span style={{ '--r': `${rotate}deg` }} className="folder-body flex rotate-[var(--r)] flex-col items-center">
        <svg aria-hidden="true" className="h-12 w-16 drop-shadow-sm" viewBox="0 0 64 48">
          <path d="M4 8a4 4 0 0 1 4-4h14l5 6h29a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={color} stroke="#18181B" strokeWidth="2" />
          <path d="M4 15h56" stroke="#18181B" strokeWidth="1.5" />
        </svg>
        <span className="-mt-2 rounded-sm border border-ink bg-white px-2 py-0.5 font-mono text-[13px] font-medium">{label}</span>
      </span>
    </button>
  )
}