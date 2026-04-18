export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-2xl border border-white/5 bg-surface/80 p-6 shadow-[0_0_0_1px_rgba(34,211,238,0.06)] backdrop-blur-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
