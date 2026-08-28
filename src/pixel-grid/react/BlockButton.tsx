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
  onClick,
  className,
  ...props
}: BlockButtonProps) {
  const isWhite = variant === 'white'

  return (
    <div className={cn('group inline-flex flex-col', wrapperClassName)}>
      <div className="h-0 group-active:h-2 transition-all duration-100"></div>
      <button
        className={cn(
          'border-1 border-black cursor-pointer font-block select-none [font-smooth:never] [-webkit-font-smoothing:none] outline-1 outline-transparent hover:outline-white transition-all duration-100',
          className
        )}
        onClick={onClick}
        {...props}
      >
        {layered ? (
          /* Double-Bevel 3D Layered Effect (Single Valid HTML Button) */
          <div className="bg-[#292929] border-1 border-[#404040] p-1 text-white">
            <div
              className={cn(
                'font-block border-1',
                padding,
                isWhite
                  ? 'bg-[#D1D2D4] border-white/60 text-black'
                  : 'bg-[#181818] border-zinc-700 text-white',
                topClassName
              )}
            >
              {children}
            </div>
          </div>
        ) : (
          /* Standard 3D Block Face */
          <div
            className={cn(
              'font-block border-1',
              padding,
              isWhite
                ? 'bg-[#D1D2D4] border-white/60 text-black'
                : 'bg-[#292929] border-[#404040] text-white',
              topClassName
            )}
          >
            {children}
          </div>
        )}

        {/* Bottom Extrusion Shadow Bar */}
        <div
          className={cn(
            'h-3 group-active:h-1 transition-all duration-100',
            isWhite ? 'bg-[#565859]' : 'bg-[#222222]',
            bottomClassName
          )}
        ></div>
      </button>
    </div>
  )
}

export default BlockButton
