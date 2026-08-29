import React from 'react'
import { cn } from '../utils/cn'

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

const SUPPORTED_COLUMN_COUNT = 16

function normalizeColumnCount(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return 1
  return Math.min(SUPPORTED_COLUMN_COUNT, Math.max(1, Math.trunc(value)))
}

export function Grid({
  children,
  columns = 1,
  gap = 4,
  className = '',
  style,
  ...props
}: GridProps) {
  const columnClasses: string[] = []

  if (typeof columns === 'number') {
    columnClasses.push(`pixel-grid-cols-${normalizeColumnCount(columns)}`)
  } else if (typeof columns === 'object') {
    if (columns.base !== undefined) columnClasses.push(`pixel-grid-cols-${normalizeColumnCount(columns.base)}`)
    if (columns.sm !== undefined) columnClasses.push(`sm:pixel-grid-cols-${normalizeColumnCount(columns.sm)}`)
    if (columns.md !== undefined) columnClasses.push(`md:pixel-grid-cols-${normalizeColumnCount(columns.md)}`)
    if (columns.lg !== undefined) columnClasses.push(`lg:pixel-grid-cols-${normalizeColumnCount(columns.lg)}`)
    if (columns.xl !== undefined) columnClasses.push(`xl:pixel-grid-cols-${normalizeColumnCount(columns.xl)}`)
  }

  const gapStyle = { '--pixel-gap': `calc(${gap} * var(--pixel))`, gap: `var(--pixel-gap)` }

  return (
    <div
      className={cn('pixel-grid', columnClasses, className)}
      style={{ ...gapStyle, ...style } as React.CSSProperties}
      data-pixel-axis="row"
      {...props}
    >
      {children}
    </div>
  )
}
