# Current design-system contract

This note is for contributors. The public product documentation lives in the
TanStack app under `/docs`; this file records the seams that should stay stable
while the laboratory evolves.

## Package boundary

`packages/pixel-grid` owns the reusable implementation:

- `src/react/` contains layout primitives, typography and visual components.
- `src/css/` contains the Tailwind v4 entry point and its specialized stylesheets.
- `fonts/` contains the metric-stable BlockFont TTF assets shipped by the package.
- `src/utils/cn.ts` is the single class-merging helper used by components.

`apps/docs` owns only the application shell, route composition, documentation
content and app-specific presentation. It imports the library as
`@pxl/pixel-grid`, including `@pxl/pixel-grid/css`; it must not reach into the
package through relative filesystem paths.

## Virtual-pixel invariant

`PixelCanvas` publishes `--pixel` and provides the React context. The default is
`1.5px`, so a numeric value `N` means `calc(N * var(--pixel))`.

The CSS package is responsible for:

- overriding Tailwind v4 `text-*` and numeric `leading-*` tokens;
- quantizing numeric spacing and border utilities;
- rounding Grid and distributed Row/Column tracks with `round(down, …)`;
- defining the debug overlay on the virtual-pixel boundaries;
- keeping BlockFont smoothing policy centralized in `.font-block`.

The BlockFont TTF files are part of the visual contract. Do not replace them
with a converted webfont format without comparing the archive screenshot and
intrinsic text widths: a font with the same CSS size can still produce a
different pixel scale.

Do not add an isolated `text-[calc(...)]`, `leading-[calc(...)]` or smoothing
recipe to a component when the behavior belongs to the package contract. Add a
token or a semantic component rule instead.

## Strict versus intrinsic layout

The alignment validator measures coordinates relative to the nearest
`PixelCanvas`. A component should opt into `data-pixel-align="strict"` only when
its outer box has a real geometric contract.

Text inside an arbitrary sentence is intrinsic: its width and baseline depend
on the surrounding font run. `Code mode="inline"` therefore remains intrinsic.
Block code, cards, buttons, frames and layout rails can be strict. WebGL pixels
from `PixelBlast` are decorative and ignored by the validator, even though the
shader receives the same virtual-pixel origin.

## Component interface rules

Prefer a small, semantic public interface with a deep implementation:

- expose `className`, `style` and native HTML props where they are meaningful;
- merge conditional and caller classes with `cn()` at the component boundary;
- use `Text` for semantic HTML and `PixelText` for the same API with BlockFont;
- keep visual defaults in package CSS so a normal Tailwind utility can override
  them at the call site;
- avoid creating aliases solely for compatibility in this experimental codebase.

`BlockButton` and `BlockCard` are the current OreUI-style surfaces. Their face,
outline and extrusion are intentionally separate elements because the faux 3D
band is part of the visual contract, not a box-shadow approximation.

## Contributor loop

```bash
npm run generate-routes
npm run typecheck
npm run build
```

Then inspect the relevant route in the docs app with the grid debug toggle. A
strict alignment failure is a signal to inspect the parent geometry, track
distribution, line-height and border width before adding a local offset.

## Deployment contract

The app build produces `dist/client` and `dist/server`. The Worker deployment
uses the generated Wrangler configuration and preserves TanStack Start SSR. The
Pages deployment is deliberately static: prerendering crawls the documentation
links and publishes `dist/client`. If the app gains request-dependent behavior,
use Workers instead of extending the Pages path.
