export function Button({
  children,
  className = '',
  variant = 'primary',
  as: Tag = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-accent text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:bg-accent/90',
    ghost:
      'border border-accent/40 text-glow hover:border-glow/60 hover:bg-surface/80',
  }

  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
