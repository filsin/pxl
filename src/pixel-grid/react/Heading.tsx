import React from 'react'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3
  children: React.ReactNode
  className?: string
}

export function Heading({
  level = 1,
  children,
  className = '',
  style,
  ...props
}: HeadingProps) {
  const Component = (`h${level}` as unknown) as React.ElementType

  const stylesByLevel = {
    1: {
      fontSize: 'var(--font-pixel-xl)',
      lineHeight: 'var(--leading-pixel-xl)',
      marginBottom: 'calc(4 * var(--pixel))',
    },
    2: {
      fontSize: 'var(--font-pixel-lg)',
      lineHeight: 'var(--leading-pixel-lg)',
      marginBottom: 'calc(3 * var(--pixel))',
    },
    3: {
      fontSize: 'var(--font-pixel-base)',
      lineHeight: 'var(--leading-pixel-base)',
      marginBottom: 'calc(2 * var(--pixel))',
    },
  }

  return (
    <Component
      className={`font-block font-bold tracking-wider text-white [font-smooth:never] [-webkit-font-smoothing:none] ${className}`}
      style={{ ...stylesByLevel[level], ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}
