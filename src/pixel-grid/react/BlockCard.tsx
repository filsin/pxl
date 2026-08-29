import React from 'react'
import { cn } from '../utils/cn'

export interface BlockCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  variant?: 'white' | 'dark'
  side?: 'bottom' | 'right' | 'left' | 'top'
  padding?: string
  className?: string
  topClassName?: string
  bottomClassName?: string
}

export function BlockCard({
  children,
  variant = 'dark',
  side = 'bottom',
  padding = 'p-4',
  className,
  topClassName,
  bottomClassName,
  ...props
}: BlockCardProps) {
  const isWhite = variant === 'white'

  const contentFace = (
    <div
      className={cn(
        'pixel-block-card__face font-block border-1 min-w-0',
        side === 'right' || side === 'left' ? 'flex-1' : '',
        padding,
        isWhite
          ? 'bg-[#D1D2D4] border-white/60 text-black'
          : 'bg-[#292929] border-[#404040] text-white',
        topClassName
      )}
    >
      {children}
    </div>
  )

  const extrusionStrip = (
    <div
      className={cn(
        'pixel-block-card__extrusion shrink-0',
        side === 'right' || side === 'left' ? 'w-2' : 'h-2',
        isWhite ? 'bg-[#565859]' : 'bg-[#222222]',
        bottomClassName
      )}
    ></div>
  )

  return (
    <div
      className={cn(
        'pixel-block-card border-1 border-black font-block [font-smooth:never] [-webkit-font-smoothing:none]',
        'min-w-0',
        side === 'right' || side === 'left' ? 'flex flex-row' : 'flex flex-col',
        className
      )}
      data-pixel-align="strict"
      {...props}
    >
      {side === 'left' || side === 'top' ? (
        <>
          {extrusionStrip}
          {contentFace}
        </>
      ) : (
        <>
          {contentFace}
          {extrusionStrip}
        </>
      )}
    </div>
  )
}

export default BlockCard
