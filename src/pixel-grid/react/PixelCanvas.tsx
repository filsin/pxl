import React, { createContext, useContext, useState, useEffect } from 'react'

interface PixelGridContextType {
  debug: boolean
  toggleDebug: () => void
  pixelSize: number
}

const PixelGridContext = createContext<PixelGridContextType>({
  debug: false,
  toggleDebug: () => {},
  pixelSize: 2,
})

export const usePixelGrid = () => useContext(PixelGridContext)

export interface PixelCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  debug?: boolean
  className?: string
}

export function PixelCanvas({
  children,
  debug: initialDebug = false,
  className = '',
  ...props
}: PixelCanvasProps) {
  const [debug, setDebug] = useState(initialDebug)

  const toggleDebug = () => setDebug((prev) => !prev)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut: Cmd/Ctrl + Shift + G or 'P' key outside inputs
      if (
        (e.key === 'G' && e.shiftKey && (e.metaKey || e.ctrlKey)) ||
        (e.key === 'p' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName))
      ) {
        e.preventDefault()
        toggleDebug()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <PixelGridContext.Provider value={{ debug, toggleDebug, pixelSize: 2 }}>
      <div
        className={`pixel-canvas ${debug ? 'pixel-grid-debug' : ''} ${className}`}
        {...props}
      >
        {children}
      </div>
    </PixelGridContext.Provider>
  )
}
