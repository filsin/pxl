import React from 'react'

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  size?: 'sm' | 'base' | 'lg'
  className?: string
}

export function Text({
  children,
  size = 'base',
  className = '',
  style,
  ...props
}: TextProps) {
  const sizeStyles = {
    sm: { fontSize: '14px', lineHeight: 'calc(9 * var(--pixel))' },
    base: { fontSize: '16px', lineHeight: 'calc(10 * var(--pixel))' },
    lg: { fontSize: '18px', lineHeight: 'calc(12 * var(--pixel))' },
  }

  return (
    <span
      className={`font-inter ${className}`}
      style={{ ...sizeStyles[size], ...style }}
      {...props}
    >
      {children}
    </span>
  )
}
