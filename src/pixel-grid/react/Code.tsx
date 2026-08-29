import React from 'react'
import { cn } from '../utils/cn'

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
  mode?: 'inline' | 'block'
}

export function Code({
  children,
  className,
  mode = 'inline',
  style,
  ...props
}: CodeProps) {
  return (
    <code
      className={cn(
        'pixel-code font-block text-emerald-300 bg-zinc-950/80 border-1 border-solid border-zinc-700/70 [font-smooth:never] [-webkit-font-smoothing:none]',
        mode === 'block' ? 'block' : 'inline-block',
        className,
      )}
      style={style}
      data-pixel-align={mode === 'block' ? 'strict' : 'intrinsic'}
      data-pixel-code-mode={mode}
      {...props}
    >
      {children}
    </code>
  )
}
