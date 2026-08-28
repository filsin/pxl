import React from 'react'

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

  const gapStyle = gap !== undefined ? { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` } : {}

  return (
    <div
      className={`pixel-column ${alignMap[align]} ${justifyMap[justify]} ${className}`}
      style={{ ...gapStyle, ...style }}
      data-pixel-distribute={distribute ? 'true' : undefined}
      {...props}
    >
      {children}
    </div>
  )
}
