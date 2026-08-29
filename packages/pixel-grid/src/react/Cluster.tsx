import React from 'react'
import { cn } from '../utils/cn'

export interface ClusterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  gap?: number
  align?: 'start' | 'center' | 'end' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between'
  className?: string
}

export function Cluster({
  children,
  gap = 2,
  align = 'center',
  justify = 'start',
  className = '',
  style,
  ...props
}: ClusterProps) {
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    baseline: 'items-baseline',
  }

  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  }

  const gapStyle = { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` }

  return (
    <div
      className={cn('pixel-cluster', alignMap[align], justifyMap[justify], className)}
      style={{ ...gapStyle, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
