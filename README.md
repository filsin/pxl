# 👾 PXL — Pixel Art Design System Laboratory

> [!WARNING]
> **Experimental R&D Project**
> This codebase is an **experimental laboratory**. It serves as a research and technical prototyping sandbox to engineer a **rigorously pixel-perfect Pixel Art Design System**.
> 
> **Objective:** Validate geometric primitives, typography metrics, and rendering synchronization to build the official documentation and web ecosystem for the **[SteelMC](https://github.com/Steel-Foundation/SteelMC)** project.

other warning, i asked ai to write that readme cuz i wanna focus on the project itself, people from steelmc are asking for a deployment so i had no choice but to release the repo, so don't read all that shit it's not worth it. It's just an experiment.

---

## 🎯 Vision & Technical Challenge

Rendering pixel art accurately on the modern web faces several critical hurdles:
- **Subpixel Rendering & Texture Blur:** Browser rendering engines apply antialiasing and subpixel interpolation by default, compromising the crispness of pixel assets.
- **Geometric Misalignment:** Standard flexbox, CSS grids, and fluid margins introduce fractional pixels, breaking retro grid cohesion.
- **Typographic Desynchronization:** Vector and bitmap fonts often have unaligned metrics (`font-size`, `line-height`, `baseline`) that float out of sync with the global virtual pixel grid.

**This laboratory explores a zero-compromise approach:**
Every interface element (containers, borders, spacings, fonts, bevels, and shaders) is **strictly quantized** and **snapped to a unified virtual pixel grid (`--pixel`)**.

---

## 🔬 Core Pillars & Architecture

### 1. 📐 Pixel Grid Engine & Quantization
- **Root Token `--pixel`:** Defines the virtual pixel scale (e.g., `1.5px` or `2px`), modifiable globally.
- **Container Quantization (`PixelCanvas`):** Width computed with `round(down, 100%, var(--pixel))` to eliminate viewport subpixel bleeding.
- **Interactive Debug Grid Overlay:** Toggleable SVG/CSS grid overlay (via hotkey `P` or UI button) for inspecting physical vs. virtual pixel alignment.
- **Alignment Validator (`validateLayoutAlignment`):** DOM inspection utility calculating modulus on `BoundingClientRect` coordinates across all nodes to detect subpixel leaks.

### 2. 🔤 Typographic Synchronization (BlockFont)
- **Custom Bitmap Typography (`BlockFont`):** Regular, Bold, Italic, and BoldItalic variants with `font-smooth: never` and `-webkit-font-smoothing: none`.
- **Quantized Metric Scale:** Tokenized sizes and line-heights (`--font-pixel-base`, `--font-pixel-lg`, `--leading-pixel-*`) calculated in integer multiples of `var(--pixel)`.
- **Baseline & Grid Alignment:** Snapped line heights ensuring text containers match button and card dimensions perfectly.

### 3. 🎨 Pixel Art UI Primitives & 3D Block Effects
- **Dynamic Tailwind v4 Utilities:** Custom `@utility border-*` engine scaling border widths strictly in pixel units (`calc(N * var(--pixel))`).
- **Dedicated UI Primitives:**
  - Layout: `Row`, `Column`, `Stack`, `Cluster`, `Grid`.
  - Primitives: `BlockCard` (isometric/extruded 3D pixel art cards), `BlockButton`, `Button`, `Badge`, `Tag`, `CodeBlock`, `Divider`.
  - Patterns: Quantized dashed borders (`pixel-dashed-*`).
- **WebGL Shader Effects (`PixelBlast`):** Interactive background canvas (Three.js & postprocessing) with quantized noise and pattern densities that align with the page resolution without unwanted antialiasing.

---

## 🛠️ Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) & [TanStack Router](https://tanstack.com/router) (RSC, SSR & File-based routing)
- **UI Runtime:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & CSS Custom Properties with custom grid math
- **Graphics & Shaders:** [Three.js](https://threejs.org/) & [postprocessing](https://github.com/pmndrs/postprocessing)
- **Server & Bundler:** [Vite 8](https://vite.dev/) & [Nitro](https://nitro.build/)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 20+ recommended)
- `pnpm` or `npm`

### Installation & Development Server

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Shortcuts
- Press **`P`** or click **`GRID DEBUG`** in the header navigation to toggle the subpixel alignment grid overlay.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🔗 Target Project: SteelMC

The primitives, tokens, and layout algorithms validated in this laboratory will be extracted to power the documentation portal and design system of **SteelMC**, a modern, high-performance Minecraft server implementation.
