export type ComponentNavKind = 'component' | 'hook'

export interface ComponentNavItem {
  slug: string
  name: string
  kind: ComponentNavKind
}

// Keep the sidebar manifest free of demo imports. The catalogue owns the live
// examples; this small module keeps the docs shell from pulling them into every
// route (including PixelBlast's WebGL dependencies).
export const componentNavItems: ComponentNavItem[] = [
  { slug: 'pixel-canvas', name: 'PixelCanvas', kind: 'component' },
  { slug: 'use-pixel-grid', name: 'usePixelGrid', kind: 'hook' },
  { slug: 'row', name: 'Row', kind: 'component' },
  { slug: 'column', name: 'Column', kind: 'component' },
  { slug: 'stack', name: 'Stack', kind: 'component' },
  { slug: 'cluster', name: 'Cluster', kind: 'component' },
  { slug: 'grid', name: 'Grid', kind: 'component' },
  { slug: 'text', name: 'Text', kind: 'component' },
  { slug: 'pixel-text', name: 'PixelText', kind: 'component' },
  { slug: 'button', name: 'Button', kind: 'component' },
  { slug: 'block-button', name: 'BlockButton', kind: 'component' },
  { slug: 'block-card', name: 'BlockCard', kind: 'component' },
  { slug: 'badge', name: 'Badge', kind: 'component' },
  { slug: 'tag', name: 'Tag', kind: 'component' },
  { slug: 'card', name: 'Card', kind: 'component' },
  { slug: 'code', name: 'Code', kind: 'component' },
  { slug: 'code-block', name: 'CodeBlock', kind: 'component' },
  { slug: 'divider', name: 'Divider', kind: 'component' },
  { slug: 'icon', name: 'Icon', kind: 'component' },
  { slug: 'input', name: 'Input', kind: 'component' },
  { slug: 'pixel-blast', name: 'PixelBlast', kind: 'component' },
  { slug: 'pixel-frame', name: 'PixelFrame', kind: 'component' },
]
