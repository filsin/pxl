import { cva, type VariantProps } from 'class-variance-authority';

const variants = {
  primary:
    'bg-teal-900 text-white hover:bg-teal-900/80 dark:bg-white dark:text-[#171717] dark:hover:bg-white/80',
  outline:
    'border border-teal-900/28 hover:bg-teal-900/14 hover:text-teal-900 dark:border-[#404040] dark:hover:bg-[#303030] dark:hover:text-white',
  ghost:
    'hover:bg-teal-900/14 hover:text-teal-900 dark:hover:bg-[#303030] dark:hover:text-white',
  secondary:
    'border border-teal-900/28 bg-teal-900/8 text-teal-900 hover:bg-teal-900/14 hover:text-teal-900 dark:border-[#404040] dark:bg-[#222222] dark:text-[#e5e5e5] dark:hover:bg-[#303030] dark:hover:text-white',
} as const;

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md p-2 text-sm font-medium transition-colors duration-100 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-900/56 dark:focus-visible:ring-[#8a8a8a]',
  {
    variants: {
      variant: variants,
      // fumadocs use `color` instead of `variant`
      color: variants,
      size: {
        sm: 'gap-1 px-2 py-1.5 text-xs',
        // Fumadocs' original values assume quarter-rem sizing. pxl maps
        // `size-*` to virtual pixels, so keep the shared button contract but
        // give its icons a 2x visual footprint in this design system.
        icon: 'p-1.5 [&_svg]:size-16',
        'icon-sm': 'p-1.5 [&_svg]:size-16',
        'icon-xs': 'p-1 [&_svg]:size-16',
      },
    },
  },
);

export type ButtonProps = VariantProps<typeof buttonVariants>;
