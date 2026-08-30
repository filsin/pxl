'use client';

import { useTranslations } from '@fuma-translate/react';
import { cn } from '../../../../lib/cn';
import { isActive } from '../../../../lib/urls';
import { useFooterItems } from '@fumadocs/base-ui/utils/use-footer-items';
import { usePathname } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import type * as PageTree from 'fumadocs-core/page-tree';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type ComponentProps, useMemo } from 'react';
import { BlockCard } from '@pxl/pixel-grid';
import { useTheme } from 'next-themes';

type Item = Pick<PageTree.Item, 'name' | 'description' | 'url'>;

export interface FooterProps extends ComponentProps<'div'> {
  /**
   * Items including information for the next and previous page
   */
  items?: {
    previous?: Item;
    next?: Item;
  };
}

export function Footer({ items, children, className, ...props }: FooterProps) {
  const footerList = useFooterItems();
  const pathname = usePathname();
  const { previous, next } = useMemo(() => {
    if (items) return items;

    const idx = footerList.findIndex((item) => isActive(item.url, pathname));

    if (idx === -1) return {};
    return {
      previous: footerList[idx - 1],
      next: footerList[idx + 1],
    };
  }, [footerList, items, pathname]);

  return (
    <>
      <div
        className={cn(
          '@container mt-8 grid gap-6',
          previous && next ? 'grid-cols-2' : 'grid-cols-1',
          className,
        )}
        {...props}
      >
        {previous && <FooterItem item={previous} index={0} />}
        {next && <FooterItem item={next} index={1} />}
      </div>
      {children}
    </>
  );
}

function FooterItem({ item, index }: { item: Item; index: 0 | 1 }) {
  const t = useTranslations({ note: 'pagination' });
  const { resolvedTheme } = useTheme();
  const Icon = index === 0 ? ChevronLeft : ChevronRight;

  return (
    <Link
      href={item.url}
      className={cn(
        'group block text-sm @max-lg:col-span-full',
        index === 1 && 'text-end',
      )}
    >
      <BlockCard
        side={index === 0 ? 'left' : 'right'}
        variant={resolvedTheme === 'light' ? 'white' : 'dark'}
        padding="p-5"
        className="h-full transition-colors group-hover:[&_.pixel-block-card__face]:bg-teal-900/12 dark:group-hover:[&_.pixel-block-card__face]:bg-[#303030]"
      >
        <div className="flex flex-col gap-2">
          <div
            className={cn(
              'inline-flex items-center gap-2 font-block font-bold text-teal-900 dark:text-white',
              index === 1 && 'flex-row-reverse',
            )}
          >
            <Icon className="size-7 shrink-0 rtl:rotate-180" />
            <p>{item.name}</p>
          </div>
          <p className="truncate text-xs text-teal-900/72 dark:text-[#888888]">
            {item.description ?? (index === 0 ? t('Previous Page') : t('Next Page'))}
          </p>
        </div>
      </BlockCard>
    </Link>
  );
}
