'use client';
import { Popover as Primitive } from '@base-ui/react/popover';
import * as React from 'react';
import { cn } from '../../lib/cn';

export const Popover = Primitive.Root;

export const PopoverTrigger = Primitive.Trigger;

export function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof Primitive.Popup> &
  Pick<Primitive.Positioner.Props, 'sideOffset' | 'align'>) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner align={align} side="bottom" sideOffset={sideOffset} className="z-50">
        <Primitive.Popup
          className={(s) =>
            cn(
              'z-50 origin-(--transform-origin) overflow-y-auto max-h-(--available-height) min-w-[240px] w-(--anchor-width) max-w-[98vw] rounded-xl border border-teal-900/28 bg-white/60 backdrop-blur-lg p-2 text-sm text-teal-900 shadow-lg focus-visible:outline-none data-closed:animate-fd-popover-out data-open:animate-fd-popover-in dark:border-[#404040] dark:bg-[#202020]/60 dark:text-white',
              typeof className === 'function' ? className(s) : className,
            )
          }
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export const PopoverClose = Primitive.Close;
