import React from 'react'
import { cn } from '../utils/cn'

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
}

export function Code({
  children,
  className,
  style,
  ...props
}: CodeProps) {
  return (
    <code
      className={cn(
        'pixel-code font-block text-emerald-300 bg-zinc-950/80 border-1 border-solid border-zinc-700/70 inline-block [font-smooth:never] [-webkit-font-smoothing:none]',
        className,
      )}
      style={style}
      {...props}
    >
      {children}
    </code>
  )
}
