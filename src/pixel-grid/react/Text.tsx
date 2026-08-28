import React from 'react'
import { cn } from '../utils/cn'

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  size?: 'sm' | 'base' | 'lg'
  className?: string
}

export function Text({
  children,
  size = 'base',
  className,
  style,
  ...props
}: TextProps) {
  return (
    <span
      className={cn('pixel-body-text font-inter', className)}
      data-pixel-size={size}
      style={style}
      {...props}
    >
      {children}
    </span>
  )
}
