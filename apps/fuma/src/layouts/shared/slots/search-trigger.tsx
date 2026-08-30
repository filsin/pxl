'use client';
import type { ComponentProps } from 'react';
import { Search } from 'lucide-react';
import { useSearchContext } from '@fumadocs/base-ui/contexts/search';
import { useTranslations } from '@fuma-translate/react';
import { cn } from '../../../lib/cn';
import { type ButtonProps, buttonVariants } from '../../../components/ui/button';
import { Dialog } from '@base-ui/react/dialog';

export interface SearchTriggerProps extends Omit<ComponentProps<'button'>, 'color'>, ButtonProps {
  hideIfDisabled?: boolean;
}

export function SearchTrigger({
  hideIfDisabled,
  size = 'icon-sm',
  color = 'ghost',
  ...props
}: SearchTriggerProps) {
  const { enabled, dialogHandle } = useSearchContext();
  const t = useTranslations({ note: 'search trigger' });
  if (hideIfDisabled && !enabled) return null;

  return (
    <Dialog.Trigger
      handle={dialogHandle}
      type="button"
      className={cn(
        buttonVariants({
          size,
          color,
        }),
        'text-teal-900/72 dark:text-[#888888]',
        props.className,
      )}
      data-search=""
      aria-label={t('Open Search', { note: 'aria-label' })}
    >
      <Search />
    </Dialog.Trigger>
  );
}

export interface FullSearchTriggerProps extends ComponentProps<'button'> {
  hideIfDisabled?: boolean;
}

export function FullSearchTrigger({ hideIfDisabled, ...props }: FullSearchTriggerProps) {
  const { enabled, hotKey, dialogHandle } = useSearchContext();
  const t = useTranslations({ note: 'search trigger' });
  if (hideIfDisabled && !enabled) return null;

  return (
    <Dialog.Trigger
      handle={dialogHandle}
      type="button"
      data-search-full=""
      {...props}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg border border-teal-900/28 bg-teal-900/8 p-1.5 ps-2 text-sm text-teal-900/72 transition-colors hover:bg-teal-900/14 hover:text-teal-900 dark:border-[#404040] dark:bg-[#222222]/50 dark:text-[#888888] dark:hover:bg-[#303030] dark:hover:text-white',
        props.className,
      )}
    >
      <Search className="size-14" />
      {t('Search')}
      <div className="ms-auto inline-flex gap-0.5">
        {hotKey.map((k, i) => (
          <kbd
            key={i}
            className="rounded-md border border-teal-900/28 bg-[#F1FDFA] px-1.5 text-teal-900 dark:border-[#404040] dark:bg-[#1a1a1a] dark:text-white"
          >
            {k.display}
          </kbd>
        ))}
      </div>
    </Dialog.Trigger>
  );
}
