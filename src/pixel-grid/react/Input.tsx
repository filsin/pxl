import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

export function Input({
  className = '',
  style,
  ...props
}: InputProps) {
  return (
    <input
      className={`appearance-none bg-zinc-950 text-zinc-100 font-block pixel-border border-zinc-700 focus:border-emerald-400 focus:outline-none [font-smooth:never] [-webkit-font-smoothing:none] ${className}`}
      style={{
        fontSize: 'var(--font-pixel-base)',
        lineHeight: 'var(--leading-pixel-base)',
        padding: 'calc(3 * var(--pixel)) calc(4 * var(--pixel))',
        minHeight: 'calc(18 * var(--pixel))',
        ...style,
      }}
      {...props}
    />
  )
}
