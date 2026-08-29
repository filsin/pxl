import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { cn } from '../utils/cn'

const DEFAULT_PIXEL_SIZE = 1.5

interface PixelGridContextType {
  debug: boolean
  toggleDebug: () => void
  pixelSize: number
}

const PixelGridContext = createContext<PixelGridContextType>({
  debug: false,
  toggleDebug: () => {},
  pixelSize: DEFAULT_PIXEL_SIZE,
})

export const usePixelGrid = () => useContext(PixelGridContext)

export interface PixelCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  debug?: boolean
  pixelSize?: number
  className?: string
}

export function PixelCanvas({
  children,
  debug: initialDebug = false,
  pixelSize = DEFAULT_PIXEL_SIZE,
  className = '',
  style,
  ...props
}: PixelCanvasProps) {
  const [debug, setDebug] = useState(initialDebug)

  const toggleDebug = useCallback(() => setDebug((prev) => !prev), [])
  const resolvedPixelSize = Number.isFinite(pixelSize) && pixelSize > 0 ? pixelSize : DEFAULT_PIXEL_SIZE

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isEditable =
        target?.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')

      // Shortcut: Cmd/Ctrl + Shift + G or P outside editable controls.
      if (
        (e.key === 'G' && e.shiftKey && (e.metaKey || e.ctrlKey)) ||
        (e.key.toLowerCase() === 'p' && !isEditable)
      ) {
        e.preventDefault()
        toggleDebug()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleDebug])

  const canvasStyle = {
    ...style,
    '--pixel': `${resolvedPixelSize}px`,
  } as React.CSSProperties

  return (
    <PixelGridContext.Provider value={{ debug, toggleDebug, pixelSize: resolvedPixelSize }}>
      <div
        className={cn('pixel-canvas', debug && 'pixel-grid-debug', className)}
        data-pixel-canvas="true"
        data-pixel-debug={debug ? 'true' : 'false'}
        style={canvasStyle}
        {...props}
      >
        {children}
      </div>
    </PixelGridContext.Provider>
  )
}
