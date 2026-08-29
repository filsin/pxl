import type { ReactNode } from 'react'
import {
  Badge,
  BlockButton,
  BlockCard,
  Button,
  Card,
  Cluster,
  Code,
  CodeBlock,
  Column,
  Divider,
  Grid,
  Icon,
  Input,
  PixelBlast,
  PixelCanvas,
  PixelFrame,
  PixelText,
  Row,
  Stack,
  Tag,
  Text,
} from '@pxl/pixel-grid'

export interface ComponentDoc {
  slug: string
  name: string
  kind: 'component' | 'hook'
  summary: string
  importStatement: string
  usage: string
  notes: string[]
  demo: () => ReactNode
}

const DemoBox = ({ children }: { children: ReactNode }) => (
  <div className="component-demo-box">{children}</div>
)

const demoText = (label: string) => (
  <Text as="span" size="sm" className="text-zinc-200">
    {label}
  </Text>
)

export const componentDocs: ComponentDoc[] = [
  {
    slug: 'pixel-canvas',
    name: 'PixelCanvas',
    kind: 'component',
    summary: 'Crée le contexte global de grille, publie --pixel et active le debug P.',
    importStatement: "import { PixelCanvas } from '@pxl/pixel-grid'",
    usage: `<PixelCanvas pixelSize={1.5}>
  <App />
</PixelCanvas>`,
    notes: [
      'Placez un canvas à la racine de l’application pour que toutes les mesures partagent la même origine.',
      'pixelSize est exprimé en pixels CSS réels ; les utilitaires Tailwind travaillent ensuite en pixels virtuels.',
      'Le raccourci P et le bouton de debug ne font partie du canvas que lorsque debug est activé.',
    ],
    demo: () => (
      <PixelCanvas style={{ minHeight: 'calc(90 * var(--pixel))' }} className="component-demo-canvas">
        <PixelText as="span" size="sm" bold>
          Canvas local
        </PixelText>
      </PixelCanvas>
    ),
  },
  {
    slug: 'use-pixel-grid',
    name: 'usePixelGrid',
    kind: 'hook',
    summary: 'Expose la taille de pixel résolue et les commandes de debug aux composants React.',
    importStatement: "import { usePixelGrid } from '@pxl/pixel-grid'",
    usage: `const { pixelSize, debug, toggleDebug } = usePixelGrid()`,
    notes: [
      'Le hook doit être appelé sous PixelCanvas.',
      'PixelFrame et PixelBlast l’utilisent déjà pour rester synchronisés avec --pixel.',
      'Utilisez-le pour les calculs DOM qui ne peuvent pas être exprimés directement en CSS.',
    ],
    demo: () => (
      <DemoBox>
        {demoText('Le contexte est visible par PixelFrame et PixelBlast.')}
      </DemoBox>
    ),
  },
  {
    slug: 'row',
    name: 'Row',
    kind: 'component',
    summary: 'Aligne des enfants horizontalement avec gap, align, justify et distribution optionnelle.',
    importStatement: "import { Row } from '@pxl/pixel-grid'",
    usage: `<Row gap={4} align="center" justify="between">
  <span>Left</span>
  <span>Right</span>
</Row>`,
    notes: ['gap est un nombre de pixels virtuels.', 'distribute utilise des tracks CSS arrondis lorsque les enfants doivent partager la largeur.'],
    demo: () => (
      <Row gap={4} justify="between" className="w-full">
        <DemoBox>{demoText('Left')}</DemoBox>
        <DemoBox>{demoText('Right')}</DemoBox>
      </Row>
    ),
  },
  {
    slug: 'column',
    name: 'Column',
    kind: 'component',
    summary: 'Empile les enfants verticalement avec les mêmes primitives d’alignement que Row.',
    importStatement: "import { Column } from '@pxl/pixel-grid'",
    usage: `<Column gap={6} align="start">
  <Text as="h2">Title</Text>
  <Text as="p">Body</Text>
</Column>`,
    notes: ['La valeur par défaut étire les enfants sur l’axe horizontal.', 'distribute répartit des rows quantifiées sur la hauteur disponible.'],
    demo: () => (
      <Column gap={3} align="start">
        <DemoBox>{demoText('First row')}</DemoBox>
        <DemoBox>{demoText('Second row')}</DemoBox>
      </Column>
    ),
  },
  {
    slug: 'stack',
    name: 'Stack',
    kind: 'component',
    summary: 'Version verticale compacte pour composer rapidement des blocs éditoriaux.',
    importStatement: "import { Stack } from '@pxl/pixel-grid'",
    usage: `<Stack gap={4}>
  <Card>One</Card>
  <Card>Two</Card>
</Stack>`,
    notes: ['Le gap par défaut vaut 4 pixels virtuels.', 'Ajoutez vos utilitaires Tailwind à côté de la primitive ; className est fusionnée par cn().'],
    demo: () => (
      <Stack gap={3}>
        <DemoBox>{demoText('Stack item')}</DemoBox>
        <DemoBox>{demoText('Stack item')}</DemoBox>
      </Stack>
    ),
  },
  {
    slug: 'cluster',
    name: 'Cluster',
    kind: 'component',
    summary: 'Regroupe des éléments horizontaux qui peuvent passer à la ligne.',
    importStatement: "import { Cluster } from '@pxl/pixel-grid'",
    usage: `<Cluster gap={2} align="center" wrap>
  <Tag>Rust</Tag>
  <Tag>WASM</Tag>
</Cluster>`,
    notes: ['Cluster est idéal pour les tags, badges et actions courtes.', 'wrap est activé par défaut dans la primitive CSS.'],
    demo: () => (
      <Cluster gap={2} className="max-w-[calc(160*var(--pixel))]">
        <Tag active>Rust</Tag>
        <Tag>WASM</Tag>
        <Tag>Docs</Tag>
      </Cluster>
    ),
  },
  {
    slug: 'grid',
    name: 'Grid',
    kind: 'component',
    summary: 'Construit des colonnes dont chaque frontière reste sur la grille virtuelle.',
    importStatement: "import { Grid } from '@pxl/pixel-grid'",
    usage: `<Grid columns={{ base: 1, md: 3 }} gap={4}>
  {items.map((item) => <Card key={item.id}>{item.name}</Card>)}
</Grid>`,
    notes: ['Les valeurs columns vont de 1 à 16.', 'Les tracks sont arrondis vers le bas et le reliquat reste au bord final.'],
    demo: () => (
      <Grid columns={3} gap={3} className="w-full">
        <DemoBox>{demoText('01')}</DemoBox>
        <DemoBox>{demoText('02')}</DemoBox>
        <DemoBox>{demoText('03')}</DemoBox>
      </Grid>
    ),
  },
  {
    slug: 'text',
    name: 'Text',
    kind: 'component',
    summary: 'Composant typographique polymorphe pour p, span, headings, liens et labels.',
    importStatement: "import { Text } from '@pxl/pixel-grid'",
    usage: `<Text as="h2" size="2xl">
  A quantized heading
</Text>
<Text as="p" size="base">
  A readable paragraph.
</Text>`,
    notes: ['as choisit la balise sémantique ; size choisit une classe text-* Tailwind quantifiée.', 'Les line-heights et marges sémantiques sont ajoutés par le package CSS.'],
    demo: () => (
      <Column gap={2}>
        <Text as="h3" size="lg" className="m-0 text-white">
          Quantized heading
        </Text>
        <Text as="p" size="base" className="m-0 max-w-[calc(240*var(--pixel))]">
          Text keeps semantic markup and grid-safe metrics together.
        </Text>
      </Column>
    ),
  },
  {
    slug: 'pixel-text',
    name: 'PixelText',
    kind: 'component',
    summary: 'Dérive de Text et applique BlockFont avec les mêmes tailles et balises.',
    importStatement: "import { PixelText } from '@pxl/pixel-grid'",
    usage: `<PixelText as="h1" size="3xl" bold>
  Pixel title
</PixelText>`,
    notes: ['PixelText accepte les mêmes props as et size que Text.', 'bold et italic ajoutent seulement les variations BlockFont ; cn() fusionne les classes appelantes.'],
    demo: () => (
      <PixelText as="h2" size="2xl" bold className="m-0 text-emerald-300">
        BlockFont title
      </PixelText>
    ),
  },
  {
    slug: 'button',
    name: 'Button',
    kind: 'component',
    summary: 'Bouton fonctionnel standard avec variantes, métriques et interaction pixel-pressable.',
    importStatement: "import { Button } from '@pxl/pixel-grid'",
    usage: `<Button variant="primary" size="base" onClick={save}>
  Save changes
</Button>`,
    notes: ['Les variantes primary, secondary, outline, ghost et danger utilisent la palette actuelle.', 'Les tailles sont quantifiées dans components.css.'],
    demo: () => (
      <Cluster gap={3}>
        <Button variant="primary" size="sm">Primary</Button>
        <Button variant="outline" size="sm">Outline</Button>
      </Cluster>
    ),
  },
  {
    slug: 'block-button',
    name: 'BlockButton',
    kind: 'component',
    summary: 'Bouton OreUI avec face, contour et bande d’extrusion de deux pixels virtuels.',
    importStatement: "import { BlockButton } from '@pxl/pixel-grid'",
    usage: `<BlockButton variant="white" padding="p-2 px-8">
  PLAY
</BlockButton>`,
    notes: ['La bande basse simule le front 3D et se replie à l’activation.', 'layered active une seconde couche de bevel ; topClassName et bottomClassName permettent de personnaliser chaque surface.'],
    demo: () => <BlockButton variant="white">PLAY</BlockButton>,
  },
  {
    slug: 'block-card',
    name: 'BlockCard',
    kind: 'component',
    summary: 'Surface OreUI avec une face et une extrusion latérale ou basse.',
    importStatement: "import { BlockCard } from '@pxl/pixel-grid'",
    usage: `<BlockCard variant="dark" side="bottom" padding="p-4">
  <PixelText as="h3">Card title</PixelText>
  <Text as="p">Card content.</Text>
</BlockCard>`,
    notes: ['side accepte bottom, top, left et right.', 'La face reste flexible sur les côtés verticaux et la bande est toujours un nombre entier de pixels virtuels.'],
    demo: () => (
      <BlockCard padding="p-4" className="w-full max-w-[calc(260*var(--pixel))]">
        <PixelText as="h3" size="lg" bold className="m-0">Block surface</PixelText>
        <Text as="p" size="sm" className="m-0 mt-2">Face + extrusion.</Text>
      </BlockCard>
    ),
  },
  {
    slug: 'badge',
    name: 'Badge',
    kind: 'component',
    summary: 'Étiquette compacte pour une information d’état ou de catégorie.',
    importStatement: "import { Badge } from '@pxl/pixel-grid'",
    usage: `<Badge variant="emerald">Stable</Badge>`,
    notes: ['Les variantes emerald, amber, sky et zinc conservent les accents du système.', 'Le texte et le border sont métrés en pixels virtuels.'],
    demo: () => (
      <Cluster gap={2}>
        <Badge>Stable</Badge>
        <Badge variant="amber">Beta</Badge>
      </Cluster>
    ),
  },
  {
    slug: 'tag',
    name: 'Tag',
    kind: 'component',
    summary: 'Tag sélectionnable avec état actif et support clavier minimal.',
    importStatement: "import { Tag } from '@pxl/pixel-grid'",
    usage: `<Tag active onClick={() => setFilter('rust')}>
  Rust
</Tag>`,
    notes: ['Sans onClick, Tag reste une étiquette visuelle.', 'Avec onClick, role et tabIndex sont ajoutés et Entrée/Espace déclenchent l’action.'],
    demo: () => (
      <Cluster gap={2}>
        <Tag active>Selected</Tag>
        <Tag>Available</Tag>
      </Cluster>
    ),
  },
  {
    slug: 'card',
    name: 'Card',
    kind: 'component',
    summary: 'Carte plate avec padding virtuel, variantes et ombres pixel.',
    importStatement: "import { Card } from '@pxl/pixel-grid'",
    usage: `<Card variant="accent" padding={6}>
  <Text as="p">Content</Text>
</Card>`,
    notes: ['padding est un nombre de pixels virtuels et est stocké dans une custom property.', 'Les variantes default, accent et flat laissent les utilitaires de l’appelant compléter le rendu.'],
    demo: () => (
      <Card variant="accent" padding={4} className="max-w-[calc(260*var(--pixel))]">
        <Text as="p" size="sm" className="m-0">Accent card surface.</Text>
      </Card>
    ),
  },
  {
    slug: 'code',
    name: 'Code',
    kind: 'component',
    summary: 'Inline code ou bloc court basé sur PixelText et BlockFont.',
    importStatement: "import { Code } from '@pxl/pixel-grid'",
    usage: `<Text as="p">Run <Code>npm run dev</Code>.</Text>
<Code mode="block">npm run build</Code>`,
    notes: ['mode inline reste intrinsèque : un fragment de texte ne peut pas garantir un x-origin global.', 'mode block se marque strict et convient aux snippets placés seuls dans un flux.'],
    demo: () => (
      <Text as="p" size="sm" className="m-0">
        Run <Code>npm run dev</Code> to start the lab.
      </Text>
    ),
  },
  {
    slug: 'code-block',
    name: 'CodeBlock',
    kind: 'component',
    summary: 'Conteneur pre lisible pour les exemples documentaires.',
    importStatement: "import { CodeBlock } from '@pxl/pixel-grid'",
    usage: `<CodeBlock title="terminal">
  npm install @pxl/pixel-grid
</CodeBlock>`,
    notes: ['Le composant reçoit une string et conserve les retours à la ligne.', 'Le titre est optionnel ; le contenu reste scrollable horizontalement.'],
    demo: () => (
      <CodeBlock title="terminal" className="w-full">
        npm install @pxl/pixel-grid
      </CodeBlock>
    ),
  },
  {
    slug: 'divider',
    name: 'Divider',
    kind: 'component',
    summary: 'Séparateur horizontal ou vertical, plein ou dashed, métrés en pixels virtuels.',
    importStatement: "import { Divider } from '@pxl/pixel-grid'",
    usage: `<Divider dashed thickness={1} />
<Divider orientation="vertical" dashed={false} />`,
    notes: ['Les dashes sont produits par les utilitaires pixel-dashed-* du package CSS.', 'La marge automatique vaut 10 pixels virtuels et peut être surchargée par style/className.'],
    demo: () => (
      <Column gap={2} className="w-full">
        <Divider dashed />
        {demoText('Divider on the virtual grid')}
        <Divider dashed={false} />
      </Column>
    ),
  },
  {
    slug: 'icon',
    name: 'Icon',
    kind: 'component',
    summary: 'Wrapper SVG dont la taille est exprimée en pixels virtuels.',
    importStatement: "import { Icon } from '@pxl/pixel-grid'",
    usage: `<Icon size={12} aria-label="Arrow">
  <path d="M2 8h9M8 4l4 4-4 4" />
</Icon>`,
    notes: ['Icon conserve les props SVG et utilise currentColor.', 'size est tronqué en entier avant d’être écrit dans --pixel-icon-size.'],
    demo: () => (
      <Icon size={14} className="text-emerald-300" aria-label="Arrow">
        <path d="M2 8h9M8 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </Icon>
    ),
  },
  {
    slug: 'input',
    name: 'Input',
    kind: 'component',
    summary: 'Champ natif avec border, focus et métriques BlockFont quantifiés.',
    importStatement: "import { Input } from '@pxl/pixel-grid'",
    usage: `<Input type="text" placeholder="Project name" />`,
    notes: ['Toutes les props HTMLInputElement sont transmises.', 'Les classes Tailwind ajoutées après className peuvent ajuster le fond ou la couleur de focus.'],
    demo: () => <Input defaultValue="pxl" aria-label="Project name" className="w-[calc(180*var(--pixel))]" />,
  },
  {
    slug: 'pixel-blast',
    name: 'PixelBlast',
    kind: 'component',
    summary: 'Effet WebGL de particules/pixels qui reprend l’origine et la taille de la grille.',
    importStatement: "import { PixelBlast } from '@pxl/pixel-grid'",
    usage: `<PixelBlast
  variant="square"
  pixelSize={1}
  color="#10b981"
  transparent
/>`,
    notes: ['L’effet est décoratif et est exclu du rapport d’alignement strict.', 'antialias={false} et pixelSize={1} sont de bons points de départ pour des motifs nets.'],
    demo: () => (
      <div className="component-demo-blast">
        <PixelBlast variant="square" pixelSize={1} color="#10b981" patternScale={3} transparent speed={0.2} />
        <PixelText as="span" size="sm" bold className="relative z-10">WebGL pixels</PixelText>
      </div>
    ),
  },
  {
    slug: 'pixel-frame',
    name: 'PixelFrame',
    kind: 'component',
    summary: 'Cadre à coins pixel avec hauteur de contenu arrondie au pixel virtuel.',
    importStatement: "import { PixelFrame } from '@pxl/pixel-grid'",
    usage: `<PixelFrame radius="md" borderColor="emerald">
  <Text as="p">Framed content.</Text>
</PixelFrame>`,
    notes: ['radius contrôle les presets de coins de xs à 2xl.', 'ResizeObserver aligne la hauteur du contenu après mesure ; borderColor peut être un preset ou une couleur CSS.'],
    demo: () => (
      <PixelFrame radius="md" borderColor="emerald" className="max-w-[calc(260*var(--pixel))]">
        <Text as="p" size="sm" className="m-0 p-3">Framed content.</Text>
      </PixelFrame>
    ),
  },
]

export function getComponentDoc(slug: string) {
  return componentDocs.find((component) => component.slug === slug)
}
