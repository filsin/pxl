# Walkthrough: Pixel Grid Engine & Root Route Border Adaptation

We updated all border declarations in the root route (`src/routes/index.tsx`) and components to utilize the new custom Tailwind v4 utility `@utility border-*`:

```css
@utility border-* {
    border-width: calc(--value(integer) * var(--pixel));
}
```

---

## Changes Applied

- Replaced all default border utilities (`border`, `border-b`, `border-t`, `border-l-2`, `border-r`, `border-l-4`, etc.) in `src/routes/index.tsx` with single-pixel-unit utilities:
  - `border-1` (`calc(1 * var(--pixel))` = 2px)
  - `border-b-1`
  - `border-t-1`
  - `border-l-1`
  - `border-r-1`
- Updated `CodeBlock.tsx` to use `border-1` and `border-b-1`.

---

## Verification Results

### Build Compilation
```bash
$ npm run build
vite v8.2.2 building client environment for production...
✓ 146 modules transformed.
vite v8.2.2 building ssr environment for production...
✓ 72 modules transformed.
[nitro] ✔ Generated public .output/public
```
- **Exit Code**: `0` (Success)
