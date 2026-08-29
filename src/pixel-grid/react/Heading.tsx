import React from 'react'
import { cn } from '../utils/cn'

const HEADING_TAGS = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
} as const

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3
  children: React.ReactNode
  className?: string
}

export function Heading({
  level = 1,
  children,
  className,
  style,
  ...props
}: HeadingProps) {
  const Component = HEADING_TAGS[level]

  return (
    <Component
      className={cn(
        'pixel-heading font-block font-bold tracking-[var(--pixel)] text-white [font-smooth:never] [-webkit-font-smoothing:none]',
        className,
      )}
      data-pixel-level={level}
      style={style}
      {...props}
    >
      {children}
    </Component>
  )
}
