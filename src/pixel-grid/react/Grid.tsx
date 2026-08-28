import React from 'react'

export interface GridColumnsResponsive {
  base?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
}

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  columns?: number | GridColumnsResponsive
  gap?: number
  className?: string
}

export function Grid({
  children,
  columns = 1,
  gap = 4,
  className = '',
  style,
  ...props
}: GridProps) {
  let colClasses = ''

  if (typeof columns === 'number') {
    colClasses = `pixel-grid-cols-${columns}`
  } else if (typeof columns === 'object') {
    if (columns.base) colClasses += `pixel-grid-cols-${columns.base} `
    if (columns.sm) colClasses += `sm:pixel-grid-cols-${columns.sm} `
    if (columns.md) colClasses += `md:pixel-grid-cols-${columns.md} `
    if (columns.lg) colClasses += `lg:pixel-grid-cols-${columns.lg} `
    if (columns.xl) colClasses += `xl:pixel-grid-cols-${columns.xl} `
  }

  const gapStyle = { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` }

  return (
    <div
      className={`pixel-grid ${colClasses.trim()} ${className}`}
      style={{ ...gapStyle, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
