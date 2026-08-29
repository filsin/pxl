# @pxl/pixel-grid

The reusable part of `pxl`: React layout primitives, OreUI-inspired surfaces,
the virtual pixel CSS entry point, the metric-stable BlockFont TTF assets and
the PixelBlast effect.

## Install

```bash
npm install @pxl/pixel-grid
```

```css
@import "tailwindcss";
@import "@pxl/pixel-grid/css";
```

```tsx
import { BlockCard, PixelCanvas, PixelText } from '@pxl/pixel-grid'

export function Screen() {
  return (
    <PixelCanvas pixelSize={1.5}>
      <BlockCard>
        <PixelText as="h2" size="2xl">Hello grid</PixelText>
      </BlockCard>
    </PixelCanvas>
  )
}
```

The CSS entry point overrides Tailwind v4 spacing, border and text tokens so
normal utility classes resolve to integer virtual pixels. `PixelCanvas` owns the
runtime `--pixel` value and provides the context consumed by `usePixelGrid`.

The package is source-owned in this monorepo, while `npm run build` emits the
JavaScript and declaration files in `dist/` for eventual external publishing.
Use `npm run dev` from the repository root to watch the package while the docs
app runs.
