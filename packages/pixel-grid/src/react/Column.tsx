import React from 'react'
import { cn } from '../utils/cn'

export interface ColumnProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  gap?: number
  distribute?: boolean
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  className?: string
}

export function Column({
  children,
  gap,
  distribute = false,
  align = 'stretch',
  justify = 'start',
  className = '',
  style,
  ...props
}: ColumnProps) {
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  }

  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  }

  const itemCount = React.Children.count(children)
  const gapStyle = gap !== undefined ? { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` } : {}
  const layoutStyle = {
    ...gapStyle,
    ...(distribute ? { '--pixel-item-count': itemCount } : {}),
    ...style,
  } as React.CSSProperties

  return (
    <div
      className={cn('pixel-column', alignMap[align], justifyMap[justify], className)}
      style={layoutStyle}
      data-pixel-distribute={distribute ? 'true' : undefined}
      data-pixel-axis="column"
      data-pixel-item-count={itemCount}
      {...props}
    >
      {children}
    </div>
  )
}
