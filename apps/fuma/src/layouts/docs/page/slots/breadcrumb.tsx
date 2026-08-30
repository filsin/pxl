'use client';

import { useTreePath, useTreeContext } from '@fumadocs/base-ui/contexts/tree';
import { cn } from '../../../../lib/cn';
import { type BreadcrumbOptions, getBreadcrumbItemsFromPath } from 'fumadocs-core/breadcrumb';
import Link from 'fumadocs-core/link';
import { ChevronRight } from 'lucide-react';
import { type ComponentProps, useMemo, Fragment } from 'react';

export type BreadcrumbProps = BreadcrumbOptions & ComponentProps<'div'>;

export function Breadcrumb({
  includeRoot,
  includeSeparator,
  includePage,
  ...props
}: BreadcrumbProps) {
  const path = useTreePath();
  const { root } = useTreeContext();
  const items = useMemo(() => {
    return getBreadcrumbItemsFromPath(root, path, {
      includePage,
      includeSeparator,
      includeRoot,
    });
  }, [includePage, includeRoot, includeSeparator, path, root]);

  if (items.length === 0) return null;

  return (
    <div
      {...props}
      className={cn('flex items-center gap-2 font-block text-xs text-teal-900/72 dark:text-[#888888]', props.className)}
    >
      {items.map((item, i) => {
        const className = cn(
          'truncate',
          i === items.length - 1 && 'font-bold text-teal-900 dark:text-white',
        );

        return (
          <Fragment key={i}>
            {i !== 0 && <ChevronRight className="size-6 shrink-0 text-teal-900/35 dark:text-[#404040]" />}
            {item.url ? (
              <Link
                href={item.url}
                className={cn(className, 'transition-opacity hover:opacity-80')}
              >
                {item.name}
              </Link>
            ) : (
              <span className={className}>{item.name}</span>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
