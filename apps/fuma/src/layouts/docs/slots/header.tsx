'use client';

import type { ComponentProps } from 'react';
import { Row } from '@pxl/pixel-grid';
import Link from 'fumadocs-core/link';
import { useDocsLayout } from '../client';
import { cn } from '../../../lib/cn';
import { SidebarIcon } from 'lucide-react';
import { buttonVariants } from '../../../components/ui/button';

export function Header(props: ComponentProps<'header'>) {
  const {
    isNavTransparent,
    slots,
    props: { nav },
  } = useDocsLayout();
  if (nav?.component) return nav.component;

  return (
    <header
      id="nd-subnav"
      data-transparent={isNavTransparent}
      {...props}
      className={cn(
        'pxl-docs-header sticky top-0 z-50 [grid-area:header] w-full pixel-border-dashed-b bg-white/95 text-teal-900 dark:bg-[#1a1a1a]/95 dark:text-white [--pixel-dash-color:color-mix(in_srgb,var(--color-teal-900)_48%,transparent)] dark:[--pixel-dash-color:#444444]',
        props.className,
      )}
    >
      <Row justify="between" align="start" className="pxl-shell-inner h-full w-full">
        <div className="flex min-w-0 items-center gap-6">
          {slots.navTitle && (
            <slots.navTitle className="pxl-brand inline-flex items-center font-block text-2xl font-bold text-teal-900 dark:text-white" />
          )}
          {nav?.children}
        </div>

        <nav aria-label="Primary" className="mt-2 flex items-center gap-6 lg:gap-7">
          <Link
            href="/docs"
            className="hidden font-block text-sm font-bold text-teal-900 transition-colors hover:text-teal-900 dark:text-white dark:hover:text-white sm:inline-flex"
          >
            Docs
          </Link>
          <a
            href="https://github.com/filsin/pxl"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 font-block text-sm text-teal-900/72 transition-colors hover:text-teal-900 dark:text-[#888888] dark:hover:text-white lg:inline-flex"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          {slots.themeSwitch && <slots.themeSwitch className="pxl-theme-switch hidden sm:inline-flex" />}
          {slots.searchTrigger && (
            <>
              <slots.searchTrigger.full hideIfDisabled className="pxl-search-trigger hidden md:inline-flex" />
              <slots.searchTrigger.sm hideIfDisabled className="pxl-icon-button md:hidden" />
            </>
          )}
          {slots.sidebar && (
            <slots.sidebar.trigger
              aria-label="Open navigation"
              className={cn(
                buttonVariants({ color: 'ghost', size: 'icon-sm' }),
                'pxl-icon-button md:hidden',
              )}
            >
              <SidebarIcon />
            </slots.sidebar.trigger>
          )}
        </nav>
      </Row>
    </header>
  );
}
