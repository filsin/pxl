import { PixelText, type PixelTextProps } from './PixelText'
import { cn } from '../utils/cn'

export interface CodeProps extends Omit<PixelTextProps, 'as'> {
  mode?: 'inline' | 'block'
}

export function Code({
  children,
  className,
  mode = 'inline',
  ...props
}: CodeProps) {
  return (
    <PixelText
      {...props}
      children={children}
      as="code"
      className={cn(
        'pixel-code text-emerald-300 bg-zinc-950/80 border-1 border-solid border-zinc-700/70',
        mode === 'block' ? 'block' : 'inline-block',
        className,
      )}
      data-pixel-align={mode === 'block' ? 'strict' : 'intrinsic'}
      data-pixel-code-mode={mode}
    />
  )
}
