import React from 'react'
import { cn } from '../utils/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

export function Input({
  className,
  style,
  ...props
}: InputProps) {
  return (
    <input
      className={cn(
        'pixel-input appearance-none bg-zinc-950 text-zinc-100 font-block pixel-border border-zinc-700 focus:border-emerald-400 focus:outline-none [font-smooth:never] [-webkit-font-smoothing:none]',
        className,
      )}
      style={style}
      {...props}
    />
  )
}
