import React from 'react'
import { cn } from '../utils/cn'

export interface RowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  gap?: number
  distribute?: boolean
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  wrap?: boolean
  className?: string
}

export function Row({
  children,
  gap,
  distribute = false,
  align = 'center',
  justify = 'start',
  wrap = false,
  className = '',
  style,
  ...props
}: RowProps) {
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
  }

  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  }

  const itemCount = React.Children.count(children)
  const gapStyle = gap !== undefined
    ? { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` }
    : {}
  const layoutStyle = {
    ...gapStyle,
    ...(distribute && !wrap ? { '--pixel-item-count': itemCount } : {}),
    ...style,
  } as React.CSSProperties

  return (
    <div
      className={cn('pixel-row', alignMap[align], justifyMap[justify], wrap && 'flex-wrap', className)}
      style={layoutStyle}
      data-pixel-distribute={distribute && !wrap ? 'true' : undefined}
      data-pixel-axis="row"
      data-pixel-item-count={itemCount}
      {...props}
    >
      {children}
    </div>
  )
}
