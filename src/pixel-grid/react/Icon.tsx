import React from 'react'

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number
  children?: React.ReactNode
  className?: string
}

export function Icon({
  size = 8,
  children,
  className = '',
  style,
  ...props
}: IconProps) {
  const pixelDimension = `calc(${size} * var(--pixel))`

  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={`inline-block shrink-0 ${className}`}
      style={{
        width: pixelDimension,
        height: pixelDimension,
        ...style,
      }}
      {...props}
    >
      {children}
    </svg>
  )
}
