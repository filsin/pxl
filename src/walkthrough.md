# Pixel Grid Engine: current contract

The design system uses a virtual pixel token, currently `1.5px`. The public
CSS entry point is `src/pixel-grid/css/index.css`; the app imports it after
Tailwind in `src/styles.css`:

```css
@import "tailwindcss";
@import "./pixel-grid/css/index.css";
```

`PixelCanvas` owns the runtime value. It writes `--pixel` on the canvas and
exposes the resolved number through `usePixelGrid()`. This keeps CSS layout,
React helpers, and effects such as `PixelBlast` on the same scale.

## Quantization rules

- `PixelCanvas` rounds its width down and its viewport minimum height up.
- Plain and numeric border utilities resolve to `N * var(--pixel)`.
- Numeric Tailwind padding, margin, and gap utilities are rounded down to the
  nearest virtual pixel.
- `Grid` uses explicit rounded tracks instead of `1fr`.
- `Row`/`Column` with `distribute` use explicit rounded tracks and report their
  item count to CSS.
- Component defaults are in the component layer, so caller utilities and
  direct style props can override them.

## Debugging alignment

`validateLayoutAlignment()` reads `--pixel` from the nearest canvas and measures
coordinates relative to that canvas. It ignores nodes marked
`data-pixel-ignore="true"` and only checks the canvas, layout primitives, and
components explicitly marked strict. Intrinsic text widths and decorative
effects are not false positives for the strict report.

The `P` shortcut and the header button toggle the visual grid overlay.

## Current page shell

The documentation route keeps its original content and visual palette. Its
desktop three-column shell is a pixel-grid layout with fixed sidebar rails and
a quantized central track. Mobile stacking remains intentionally minimal for
now; the next responsive pass can choose a mobile information hierarchy rather
than pretending the desktop navigation is already designed for small screens.
