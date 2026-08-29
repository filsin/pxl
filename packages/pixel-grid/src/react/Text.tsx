import React from 'react'
import { cn } from '../utils/cn'

export type TextElement =
  | 'p'
  | 'span'
  | 'div'
  | 'small'
  | 'label'
  | 'a'
  | 'nav'
  | 'code'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'li'

export type TextSize =
  | 'xs'
  | 'sm'
  | 'base'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '7xl'
  | '8xl'
  | '9xl'

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  as?: TextElement
  size?: TextSize
  className?: string
  href?: string
  target?: string
  rel?: string
  htmlFor?: string
}

const SIZE_CLASSES: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
  '6xl': 'text-6xl',
  '7xl': 'text-7xl',
  '8xl': 'text-8xl',
  '9xl': 'text-9xl',
}

const DEFAULT_SIZES: Record<TextElement, TextSize> = {
  p: 'base',
  span: 'base',
  div: 'base',
  small: 'xs',
  label: 'sm',
  a: 'base',
  nav: 'base',
  code: 'sm',
  h1: '3xl',
  h2: '2xl',
  h3: 'sm',
  li: 'base',
}

const ELEMENT_CLASSES: Partial<Record<TextElement, string>> = {
  p: 'leading-18 pixel-text-flow',
  h1: 'font-bold tracking-pixel text-white leading-30',
  h2: 'font-bold tracking-pixel text-white leading-20',
  h3: 'font-bold tracking-pixel text-white leading-12',
}

export function Text({
  children,
  as = 'span',
  size,
  className,
  ...props
}: TextProps) {
  const resolvedSize = size ?? DEFAULT_SIZES[as]

  return React.createElement(
    as,
    {
      ...props,
      className: cn(
        'pixel-text font-inter',
        SIZE_CLASSES[resolvedSize],
        ELEMENT_CLASSES[as],
        className,
      ),
      'data-pixel-element': as,
      'data-pixel-size': resolvedSize,
    },
    children,
  )
}
