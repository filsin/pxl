import React from 'react'
import { cn } from '../utils/cn'

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  gap?: number
  className?: string
}

export function Stack({
  children,
  gap = 4,
  className = '',
  style,
  ...props
}: StackProps) {
  const gapStyle = { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` }

  return (
    <div
      className={cn('pixel-stack', className)}
      style={{ ...gapStyle, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
