import React from 'react'
import { cn } from '../utils/cn'

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  active?: boolean
  className?: string
}

export function Tag({
  children,
  active = false,
  className,
  style,
  onClick,
  onKeyDown,
  ...props
}: TagProps) {
  const isInteractive = typeof onClick === 'function'

  return (
    <span
      className={cn(
        'pixel-tag font-block font-bold tracking-wider inline-flex items-center pixel-border select-none cursor-pointer [font-smooth:never] [-webkit-font-smoothing:none]',
        active
          ? 'bg-emerald-400 text-zinc-950 border-emerald-300 pixel-shadow-sm'
          : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:bg-zinc-800',
        className,
      )}
      data-pixel-tag="true"
      style={style}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (isInteractive && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          onClick?.(event as unknown as React.MouseEvent<HTMLSpanElement>)
        }
      }}
      {...props}
    >
      {children}
    </span>
  )
}
