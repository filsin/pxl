'use client';

import type { ComponentProps } from 'react';
import { Button, Row, usePixelGrid } from '@pxl/pixel-grid';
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
  const { debug, toggleDebug } = usePixelGrid();

  if (nav?.component) return nav.component;

  return (
    <header
      id="nd-subnav"
      data-transparent={isNavTransparent}
      {...props}
      className={cn(
        'pxl-docs-header sticky top-0 z-30 [grid-area:header] w-full pixel-border-dashed-b',
        props.className,
      )}
    >
      <Row justify="between" align="center" className="h-full w-full">
        <div className="flex min-w-0 items-center gap-6">
          {slots.navTitle && (
            <slots.navTitle className="pxl-brand inline-flex items-center font-block text-2xl font-bold text-white" />
          )}
          <span className="hidden border-1 border-[#404040] bg-[#242424] px-3 py-1 font-block text-xs tracking-pixel text-[#a3a3a3] sm:inline-flex">
            DOCS
          </span>
          {nav?.children}
        </div>

        <nav aria-label="Primary" className="flex items-center gap-5">
          <Link
            href="/docs"
            className="hidden font-block text-sm font-bold text-white transition-colors hover:text-white sm:inline-flex"
          >
            Docs
          </Link>
          <a
            href="https://github.com/filsin/pxl"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 font-block text-sm text-[#888888] transition-colors hover:text-white lg:inline-flex"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          {slots.searchTrigger && (
            <>
              <slots.searchTrigger.full hideIfDisabled className="pxl-search-trigger hidden md:inline-flex" />
              <slots.searchTrigger.sm hideIfDisabled className="pxl-icon-button md:hidden" />
            </>
          )}
          {slots.themeSwitch && <slots.themeSwitch className="pxl-theme-switch hidden sm:inline-flex" />}
          <Button
            variant={debug ? 'primary' : 'secondary'}
            size="sm"
            onClick={toggleDebug}
            className="hidden lg:inline-flex"
          >
            GRID: {debug ? 'ON' : 'OFF'} [P]
          </Button>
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
