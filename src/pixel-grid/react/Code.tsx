import React from 'react'

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
}

export function Code({
  children,
  className = '',
  style,
  ...props
}: CodeProps) {
  return (
    <code
      className={`font-block text-emerald-300 bg-zinc-950/80 border-1 border-solid border-zinc-700/70 inline-block [font-smooth:never] [-webkit-font-smoothing:none] ${className}`}
      style={{
        fontSize: 'var(--font-pixel-base)',
        lineHeight: 'var(--leading-pixel-base)',
        padding: 'calc(1 * var(--pixel)) calc(3 * var(--pixel))',
        marginInline: 'calc(1 * var(--pixel))',
        ...style,
      }}
      {...props}
    >
      {children}
    </code>
  )
}
