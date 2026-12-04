export default function LikeButton({ title, liked = false, count = 0, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={liked}
      aria-label={`Suka proyek ${title}, ${count} suka`}
      className="absolute right-2 top-2 flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 font-mono text-xs transition hover:-translate-y-0.5 active:scale-95"
    >
      <svg
        key={String(liked)}
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`h-5 w-5 stroke-2 ${liked ? 'heart-pop fill-red-500 stroke-red-500' : 'fill-none stroke-ink'}`}
      >
        <path d="M12 21s-8-5.3-8-11.2A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8 3.1C20 15.7 12 21 12 21z" />
      </svg>
      {count}
    </button>
  )
}