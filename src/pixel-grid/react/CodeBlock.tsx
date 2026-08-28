import React from 'react'
import { cn } from '../utils/cn'

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  children: string
  title?: string
  contentStyle?: React.CSSProperties
  className?: string
}

export function CodeBlock({
  children,
  title,
  contentStyle,
  className = '',
  style,
  ...props
}: CodeBlockProps) {
  return (
    <div
      className={cn('border-1 border-[#3a3a3a] bg-[#1e1e1e] overflow-hidden my-5', className)}
      style={style}
      {...props}
    >
      {title && (
        <div
          className="border-b-1 border-[#3a3a3a] bg-[#181818] text-[#888888] font-mono text-xs flex items-center justify-between"
          style={{
            padding: 'calc(4 * var(--pixel)) calc(6 * var(--pixel))',
          }}
        >
          <span className="text-[#a3a3a3] font-semibold">{title}</span>
          <span className="uppercase text-[0.7rem] tracking-wider text-[#666666]">code</span>
        </div>
      )}
      <pre
        className="font-block text-[#e5e5e5] overflow-x-auto whitespace-pre [font-smooth:never] [-webkit-font-smoothing:none] m-0"
        style={{
          fontSize: 'var(--font-pixel-base)',
          lineHeight: 'calc(15 * var(--pixel))',
          padding: 'calc(6 * var(--pixel)) calc(7 * var(--pixel))',
          ...contentStyle,
        }}
      >
        <code>{children}</code>
      </pre>
    </div>
  )
}
