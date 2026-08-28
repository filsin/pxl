import React from 'react'
import { cn } from '../utils/cn'

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
  thickness?: number
  dashed?: boolean
  className?: string
}

export function Divider({
  orientation = 'horizontal',
  thickness = 1,
  dashed = true,
  className,
  style,
  ...props
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal'
  const resolvedThickness = Number.isFinite(thickness) ? Math.max(1, Math.trunc(thickness)) : 1

  if (dashed) {
    const dashedClass = isHorizontal ? 'pixel-dashed-b' : 'pixel-dashed-r'
    const dimStyle = isHorizontal
      ? { height: `calc(${resolvedThickness} * var(--pixel))`, width: '100%', marginBlock: `calc(10 * var(--pixel))` }
      : { width: `calc(${resolvedThickness} * var(--pixel))`, height: '100%', marginInline: `calc(10 * var(--pixel))` }

    return (
      <div
        className={cn(dashedClass, className)}
        style={{ ...dimStyle, ...style }}
        {...props}
      />
    )
  }

  const dividerStyle = isHorizontal
    ? {
        height: `calc(${resolvedThickness} * var(--pixel))`,
        width: '100%',
        marginBlock: `calc(10 * var(--pixel))`,
      }
    : {
        width: `calc(${resolvedThickness} * var(--pixel))`,
        height: '100%',
        marginInline: `calc(10 * var(--pixel))`,
      }

  return (
    <div
      className={cn('bg-zinc-800', className)}
      style={{ ...dividerStyle, ...style }}
      {...props}
    />
  )
}
