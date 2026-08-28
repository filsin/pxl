import React from 'react'
import { cn } from '../utils/cn'

export interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode
  className?: string
}

export function Paragraph({
  children,
  className,
  style,
  ...props
}: ParagraphProps) {
  return (
    <p
      className={cn('pixel-paragraph font-inter text-base text-zinc-300', className)}
      style={style}
      {...props}
    >
      {children}
    </p>
  )
}
