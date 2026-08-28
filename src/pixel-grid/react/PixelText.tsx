import React from 'react'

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
  className = '',
  style,
  ...props
}: PixelTextProps) {
  const sizeStyles = {
    base: { fontSize: 'var(--font-pixel-base)', lineHeight: 'var(--leading-pixel-base)' },
    lg: { fontSize: 'var(--font-pixel-lg)', lineHeight: 'var(--leading-pixel-lg)' },
    xl: { fontSize: 'var(--font-pixel-xl)', lineHeight: 'var(--leading-pixel-xl)' },
  }

  return (
    <span
      className={`font-block [font-smooth:never] [-webkit-font-smoothing:none] ${bold ? 'font-bold' : ''} ${italic ? 'italic' : ''} ${className}`}
      style={{ ...sizeStyles[size], ...style }}
      {...props}
    >
      {children}
    </span>
  )
}
