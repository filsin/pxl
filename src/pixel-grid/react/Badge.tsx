import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  variant?: 'emerald' | 'amber' | 'sky' | 'zinc'
  className?: string
}

export function Badge({
  children,
  variant = 'emerald',
  className = '',
  style,
  ...props
}: BadgeProps) {
  const variantClasses = {
    emerald: 'bg-emerald-950 text-emerald-300 border-emerald-500/60',
    amber: 'bg-amber-950 text-amber-300 border-amber-500/60',
    sky: 'bg-sky-950 text-sky-300 border-sky-500/60',
    zinc: 'bg-zinc-800 text-zinc-300 border-zinc-600',
  }

  return (
    <span
      className={`font-block font-bold tracking-wider inline-flex items-center pixel-border select-none [font-smooth:never] [-webkit-font-smoothing:none] ${variantClasses[variant]} ${className}`}
      style={{
        fontSize: 'calc(8 * var(--pixel))',
        lineHeight: 'calc(10 * var(--pixel))',
        padding: 'calc(1 * var(--pixel)) calc(3 * var(--pixel))',
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  )
}
