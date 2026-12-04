const corners = ['-left-1.5 -top-1.5', '-right-1.5 -top-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5']

export default function SelectionBox({ children }) {
  return (
    <div className="relative inline-block border-2 border-accent bg-white/70 p-1.5">
      {corners.map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute h-2.5 w-2.5 border-2 border-accent bg-white ${pos}`} />
      ))}
      {children}
    </div>
  )
}