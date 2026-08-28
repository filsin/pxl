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
    <div className={cn('pixel-block-button', wrapperClassName)} data-pixel-align="intrinsic">
      <button
        type={type}
        className={cn(
          'border-1 border-black cursor-pointer select-none [font-smooth:never] [-webkit-font-smoothing:none] outline-1 outline-transparent hover:outline-white transition-transform duration-100',
          className
        )}
        {...props}
      >
        {layered ? (
          /* Double-Bevel 3D Layered Effect (Single Valid HTML Button) */
          <span className="pixel-block-button__layer bg-[#292929] border-1 border-[#404040] p-1 text-white">
            <span
              className={cn(
                'pixel-block-button__face font-block border-1',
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
              'pixel-block-button__face font-block border-1',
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

        {/* Bottom Extrusion Shadow Bar */}
        <span
          aria-hidden
          className={cn(
            'pixel-block-button__extrusion h-2 transition-all duration-100',
            isWhite ? 'bg-[#565859]' : 'bg-[#222222]',
            bottomClassName
          )}
        />
      </button>
    </div>
  )
}

export default BlockButton
