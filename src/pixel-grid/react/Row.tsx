import React from 'react'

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

  const gapStyle = gap !== undefined ? { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` } : {}

  return (
    <div
      className={`pixel-row ${alignMap[align]} ${justifyMap[justify]} ${wrap ? 'flex-wrap' : ''} ${className}`}
      style={{ ...gapStyle, ...style }}
      data-pixel-distribute={distribute ? 'true' : undefined}
      {...props}
    >
      {children}
    </div>
  )
}
