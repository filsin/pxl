import React from 'react'
import { cn } from '../utils/cn'

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number
  children?: React.ReactNode
  className?: string
}

export function Icon({
  size = 8,
  children,
  className,
  style,
  ...props
}: IconProps) {
  const normalizedSize = Number.isFinite(size) ? Math.max(0, Math.trunc(size)) : 8

  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={cn('pixel-icon inline-block shrink-0', className)}
      style={{
        '--pixel-icon-size': normalizedSize,
        ...style,
      } as React.CSSProperties}
      {...props}
    >
      {children}
    </svg>
  )
}
