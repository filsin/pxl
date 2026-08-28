import React from 'react'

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
  className = '',
  style,
  ...props
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal'

  if (dashed) {
    const dashedClass = isHorizontal ? 'pixel-dashed-b' : 'pixel-dashed-r'
    const dimStyle = isHorizontal
      ? { height: `calc(${thickness} * var(--pixel))`, width: '100%', marginBlock: `calc(10 * var(--pixel))` }
      : { width: `calc(${thickness} * var(--pixel))`, height: '100%', marginInline: `calc(10 * var(--pixel))` }

    return (
      <div
        className={`${dashedClass} ${className}`}
        style={{ ...dimStyle, ...style }}
        {...props}
      />
    )
  }

  const dividerStyle = isHorizontal
    ? {
        height: `calc(${thickness} * var(--pixel))`,
        width: '100%',
        marginBlock: `calc(10 * var(--pixel))`,
      }
    : {
        width: `calc(${thickness} * var(--pixel))`,
        height: '100%',
        marginInline: `calc(10 * var(--pixel))`,
      }

  return (
    <div
      className={`bg-zinc-800 ${className}`}
      style={{ ...dividerStyle, ...style }}
      {...props}
    />
  )
}
