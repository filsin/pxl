import React, { useEffect, useRef, useState } from 'react'
import { cn } from '../utils/cn'
import { usePixelGrid } from './PixelCanvas'

export type PixelRadius = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type PixelBorderPreset = 'white' | 'zinc' | 'emerald' | 'amber' | 'cyan'
export type PixelBorderColor = PixelBorderPreset | (string & {})

export interface PixelFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  radius?: PixelRadius
  borderColor?: PixelBorderColor
  contentClassName?: string
  className?: string
}

const outerRadiusClasses: Record<PixelRadius, string> = {
  xs: 'pixel-frame-xs',
  sm: 'pixel-frame-sm',
  md: 'pixel-frame-md',
  lg: 'pixel-frame-lg',
  xl: 'pixel-frame-xl',
  '2xl': 'pixel-frame-2xl',
}

const innerRadiusClasses: Record<PixelRadius, string> = {
  xs: 'pixel-frame-content-xs',
  sm: 'pixel-frame-content-sm',
  md: 'pixel-frame-content-md',
  lg: 'pixel-frame-content-lg',
  xl: 'pixel-frame-content-xl',
  '2xl': 'pixel-frame-content-2xl',
}

const presetBgClasses: Record<PixelBorderPreset, string> = {
  white: 'bg-white',
  zinc: 'bg-[#3a3a3a]',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  cyan: 'bg-cyan-400',
}

export function PixelFrame({
  children,
  radius = 'md',
  borderColor,
  contentClassName,
  className,
  style,
  ...props
}: PixelFrameProps) {
  const { pixelSize } = usePixelGrid()
  const [alignedHeight, setAlignedHeight] = useState<number | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = contentRef.current
    if (!element || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const contentHeight = entry.contentRect.height
        if (contentHeight > 0) {
          const rounded = Math.round(contentHeight / pixelSize) * pixelSize
          setAlignedHeight(rounded)
        }
      }
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [pixelSize])

  const outerClass = outerRadiusClasses[radius]
  const innerClass = innerRadiusClasses[radius]

  // Borderless mode: when borderColor is not provided or set to 'none'
  if (!borderColor || borderColor === 'none') {
    const customStyle: React.CSSProperties = {
      ...style,
      ...(alignedHeight !== null ? { height: `${alignedHeight}px` } : {}),
    }

    return (
      <div
        className={cn('inline-block w-full overflow-hidden', outerClass, className)}
        style={customStyle}
        data-pixel-align="strict"
        {...props}
      >
        <div ref={contentRef} className="w-full h-auto">
          {children}
        </div>
      </div>
    )
  }

  const isPreset = borderColor in presetBgClasses
  const bgClass = isPreset ? presetBgClasses[borderColor as PixelBorderPreset] : ''
  const customStyle: React.CSSProperties = {
    ...(!isPreset ? { backgroundColor: borderColor } : {}),
    ...style,
  }

  const innerStyle: React.CSSProperties = alignedHeight !== null ? { height: `${alignedHeight}px` } : {}

  return (
    <div
      className={cn('p-[var(--pixel)] inline-block w-full', outerClass, bgClass, className)}
      style={customStyle}
      data-pixel-align="strict"
      {...props}
    >
      <div
        className={cn('w-full overflow-hidden', innerClass, contentClassName)}
        style={innerStyle}
      >
        <div ref={contentRef} className="w-full h-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
