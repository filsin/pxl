import React from 'react'

export interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode
  className?: string
}

export function Paragraph({
  children,
  className = '',
  style,
  ...props
}: ParagraphProps) {
  return (
    <p
      className={`font-inter text-base text-zinc-300 ${className}`}
      style={{
        lineHeight: 'calc(13 * var(--pixel))',
        marginBottom: 'calc(8 * var(--pixel))',
        ...style,
      }}
      {...props}
    >
      {children}
    </p>
  )
}
