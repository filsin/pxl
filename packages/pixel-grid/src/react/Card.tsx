import React from 'react'
import { cn } from '../utils/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  padding?: number
  variant?: 'default' | 'accent' | 'flat'
  className?: string
}

export function Card({
  children,
  padding = 6,
  variant = 'default',
  className = '',
  style,
  ...props
}: CardProps) {
  const variantClasses = {
    default: 'bg-zinc-900/90 text-zinc-100 border-zinc-800 pixel-shadow',
    accent: 'bg-zinc-900/95 text-zinc-100 border-emerald-500/80 pixel-shadow-accent',
    flat: 'bg-zinc-950/60 text-zinc-200 border-zinc-800/80',
  }

  const paddingStyle = {
    '--pixel-card-padding': `calc(${padding} * var(--pixel))`,
  } as React.CSSProperties

  return (
    <div
      className={cn('pixel-card border-1', variantClasses[variant], className)}
      style={{ ...paddingStyle, ...style }}
      data-pixel-align="strict"
      {...props}
    >
      {children}
    </div>
  )
}
