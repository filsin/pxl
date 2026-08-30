import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import * as React from 'react';
import appCss from '@/styles/app.css?url';
import { RootProvider } from '@fumadocs/base-ui/provider/tanstack';
import SearchDialog from '@/components/search';
import { PixelBlast, PixelCanvas } from '@pxl/pixel-grid';
import { useTheme } from 'next-themes';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'pxl — Pixel art frontend documentation',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html
      suppressHydrationWarning
      className="bg-[#F1FDFA] text-teal-900 dark:bg-[#1a1a1a] dark:text-[#e5e5e5]"
    >
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#F1FDFA] text-teal-900 dark:bg-[#1a1a1a] dark:text-[#e5e5e5]">
        <PixelCanvas
          pixelSize={1.5}
          className="min-h-screen bg-[#F1FDFA] text-teal-900 dark:bg-[#1a1a1a] dark:text-[#e5e5e5]"
        >
          <RootProvider search={{ SearchDialog }}>
            <PixelBlastBackground />
            <Outlet />
          </RootProvider>
        </PixelCanvas>
        <Scripts />
      </body>
    </html>
  );
}

function PixelBlastBackground() {
  const { resolvedTheme } = useTheme();

  return (
    <PixelBlast
      variant="square"
      pixelSize={2}
      color={resolvedTheme === 'light' ? '#009688' : '#444444'}
      patternScale={3}
      patternDensity={1.2}
      speed={0.4}
      antialias={false}
      edgeFade={0}
      className="pxl-background-shader"
    />
  );
}
