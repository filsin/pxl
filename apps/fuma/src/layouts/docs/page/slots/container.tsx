'use client';

import type { ComponentProps } from 'react';
import { useDocsPage } from './..';
import { cn } from '../../../../lib/cn';

export function Container(props: ComponentProps<'article'>) {
  const { full } = useDocsPage();

  return (
    <main className="grid [grid-area:main] justify-items-center" data-layout-main="">
      <article
        id="nd-page"
        data-layout-content=""
        data-full={full}
        {...props}
        className={cn(
          'flex min-w-0 w-full max-w-[calc(507*var(--pixel)-100px)] flex-col gap-5 px-5 pt-20 pb-10 md:px-8 md:pt-24 xl:px-10',
          full && 'max-w-[calc(778*var(--pixel)-100px)]',
          props.className,
        )}
      >
        {props.children}
      </article>
    </main>
  );
}
