import { Text, type TextProps } from './Text'
import { cn } from '../utils/cn'

export interface PixelTextProps extends TextProps {
  bold?: boolean
  italic?: boolean
}

export function PixelText({
  bold = false,
  italic = false,
  className,
  ...props
}: PixelTextProps) {
  return (
    <Text
      {...props}
      className={cn(
        'font-block',
        bold && 'font-bold',
        italic && 'italic',
        className,
      )}
    />
  )
}
