export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-glow/30 bg-glow/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-glow ${className}`}
    >
      {children}
    </span>
  )
}
