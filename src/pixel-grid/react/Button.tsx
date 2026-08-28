import React from 'react'
import { cn } from '../utils/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'base' | 'lg'
  className?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'base',
  className,
  style,
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary: 'bg-emerald-400 text-zinc-950 border-emerald-300 pixel-shadow',
    secondary: 'bg-zinc-800 text-zinc-100 border-zinc-700 pixel-shadow',
    outline: 'bg-transparent text-emerald-400 border-emerald-500 hover:bg-emerald-500/10',
    ghost: 'bg-transparent text-zinc-300 border-transparent hover:bg-zinc-800/60',
    danger: 'bg-rose-500 text-white border-rose-400 pixel-shadow',
  }

  const sizeStyles = {
    sm: {
      fontSize: 'calc(8 * var(--pixel))',
      lineHeight: 'calc(10 * var(--pixel))',
      padding: 'calc(2 * var(--pixel)) calc(3 * var(--pixel))',
    },
    base: {
      fontSize: 'var(--font-pixel-base)',
      lineHeight: 'var(--leading-pixel-base)',
      padding: 'calc(3 * var(--pixel)) calc(5 * var(--pixel))',
    },
    lg: {
      fontSize: 'calc(14 * var(--pixel))',
      lineHeight: 'calc(18 * var(--pixel))',
      padding: 'calc(4 * var(--pixel)) calc(7 * var(--pixel))',
    },
  }

  return (
    <button
      className={cn(
        'font-block font-bold tracking-wider inline-flex items-center justify-center pixel-border pixel-pressable cursor-pointer [font-smooth:never] [-webkit-font-smoothing:none]',
        variantClasses[variant],
        className
      )}
      style={{ ...sizeStyles[size], ...style }}
      {...props}
    >
      {children}
    </button>
  )
}
