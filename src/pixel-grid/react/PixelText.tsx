import React from 'react'
import { cn } from '../utils/cn'

export interface PixelTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  size?: 'base' | 'lg' | 'xl'
  bold?: boolean
  italic?: boolean
  className?: string
}

export function PixelText({
  children,
  size = 'base',
  bold = false,
  italic = false,
  className,
  style,
  ...props
}: PixelTextProps) {
  return (
    <span
      className={cn(
        'pixel-text font-block [font-smooth:never] [-webkit-font-smoothing:none]',
        bold && 'font-bold',
        italic && 'italic',
        className,
      )}
      data-pixel-size={size}
      style={style}
      {...props}
    >
      {children}
    </span>
  )
}
