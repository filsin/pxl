import React from 'react'
import { cn } from '../utils/cn'

export interface BlockButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'white' | 'dark'
  padding?: string
  topClassName?: string
  bottomClassName?: string
  wrapperClassName?: string
  layered?: boolean
}

export function BlockButton({
  children,
  variant = 'dark',
  padding = 'p-1 px-6',
  topClassName,
  bottomClassName,
  wrapperClassName,
  layered = false,
  type = 'button',
  className,
  ...props
}: BlockButtonProps) {
  const isWhite = variant === 'white'

  return (
    <div
      className={cn('pixel-block-button group inline-flex flex-col', wrapperClassName)}
      data-pixel-align="strict"
    >
      {/* Top compensation spacer: placed OUTSIDE the button so it never appears inside the outline */}
      <span
        aria-hidden
        className="h-0 group-active:h-[calc(2*var(--pixel))] transition-all duration-75 block"
      />

      <button
        type={type}
        className={cn(
          'flex flex-col p-0 border-1 border-black cursor-pointer select-none outline-1 outline-transparent group-hover:outline-white',
          className
        )}
        {...props}
      >
        {layered ? (
          /* Double-Bevel 3D Layered Effect */
          <span className="pixel-block-button__layer relative z-10 block bg-[#292929] border-1 border-[#404040] p-1 text-white">
            <span
              className={cn(
                'pixel-block-button__face font-block border-1 block',
                padding,
                isWhite
                  ? 'bg-[#D1D2D4] border-white/60 text-black'
                  : 'bg-[#181818] border-zinc-700 text-white',
                topClassName
              )}
            >
              {children}
            </span>
          </span>
        ) : (
          /* Standard 3D Block Face */
          <span
            className={cn(
              'pixel-block-button__face relative z-10 font-block border-1 block',
              padding,
              isWhite
                ? 'bg-[#D1D2D4] border-white/60 text-black'
                : 'bg-[#292929] border-[#404040] text-white',
              topClassName
            )}
          >
            {children}
          </span>
        )}

        {/* Bottom Extrusion Shadow Bar: shrinks on active to compensate the top spacer */}
        <span
          aria-hidden
          className={cn(
            'pixel-block-button__extrusion block h-[calc(2*var(--pixel))] group-active:h-0 transition-all duration-75',
            isWhite ? 'bg-[#565859]' : 'bg-[#222222]',
            bottomClassName
          )}
        />
      </button>
    </div>
  )
}

export default BlockButton


