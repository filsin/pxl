import React from 'react'

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  active?: boolean
  className?: string
}

export function Tag({
  children,
  active = false,
  className = '',
  style,
  ...props
}: TagProps) {
  return (
    <span
      className={`font-block font-bold tracking-wider inline-flex items-center pixel-border select-none cursor-pointer [font-smooth:never] [-webkit-font-smoothing:none] ${
        active
          ? 'bg-emerald-400 text-zinc-950 border-emerald-300 pixel-shadow-sm'
          : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:bg-zinc-800'
      } ${className}`}
      style={{
        fontSize: 'var(--font-pixel-base)',
        lineHeight: 'var(--leading-pixel-base)',
        padding: 'calc(2 * var(--pixel)) calc(4 * var(--pixel))',
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  )
}
