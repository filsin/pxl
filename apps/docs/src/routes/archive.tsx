import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
  usePixelGrid,
  Row,
  Column,
  Cluster,
  Card,
  Button,
  BlockButton,
  BlockCard,
  Badge,
  Text,
  PixelText,
  Code,
  Divider,
  PixelBlast,
  PixelFrame,
} from '@pxl/pixel-grid'

export const Route = createFileRoute('/archive')({ component: Home })

function Home() {
  const { debug, toggleDebug } = usePixelGrid()

  return (
    <Column gap={0} className="min-h-screen w-full bg-[#1A1A1A] text-[#e5e5e5] relative">
      {/* Background Shader */}
      <BackgroundShader />

      {/* Header */}
      <Header debug={debug} onToggleDebug={toggleDebug} />

      {/* 3-Column Documentation Layout */}
      <div className="pixel-page-layout gap-8 lg:gap-12 xl:gap-16 p-4 lg:p-8 pb-16 flex-1 w-full max-w-[calc(1033*var(--pixel))] mx-auto relative z-10 items-start">
        <SidebarNav />

        <main className="min-w-0 max-w-[calc(507*var(--pixel))] mx-auto flex flex-col gap-2 relative z-10 w-full px-1 lg:px-4 pt-5 lg:pt-6">
          <DocHeader />
          <Divider dashed />
          <QuickstartSection />
          <Divider dashed />
          <ConfigurationSection />
          <Divider dashed />
          <ArchitectureSection />
          <Divider dashed />
          <BenchmarkSimulatorSection />
          <Divider dashed />
          <ConfigReferenceSection />
          <Divider dashed />
          <PaginationLinks />
        </main>

        <TableOfContents />
      </div>

      {/* Footer */}
      <Footer />
    </Column>
  )
}

/* ==========================================================================
   Sub-components
   ========================================================================== */

function BackgroundShader() {
  return (
    <PixelBlast
      variant="square"
      pixelSize={1}
      color="#444444"
      patternScale={3}
      patternDensity={1.2}
      speed={0.3}
      antialias={false}
      edgeFade={0}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-23"
    />
  )
}

interface HeaderProps {
  debug: boolean
  onToggleDebug: () => void
}

function Header({ debug, onToggleDebug }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full pixel-border-dashed-b bg-[#1a1a1a]/95 backdrop-blur-md px-6 lg:px-10 py-5 pb-6">
      <Row justify="between" align="start">
        <PixelText
          as="a"
          href="#"
          size="2xl"
          bold
          className="text-white tracking-normal"
        >
          SteelMC
        </PixelText>
        <nav className="flex items-center gap-6 lg:gap-7 mt-2">
          <PixelText as="a" href="#" size="sm" className="font-semibold text-white">
            Docs
          </PixelText>
          <PixelText as="a" href="#" size="sm" className="text-[#888888] hover:text-white transition-colors">
            Architecture
          </PixelText>
          <PixelText as="a" href="#" size="sm" className="text-[#888888] hover:text-white transition-colors">
            Benchmarks
          </PixelText>
          <PixelText
            as="a"
            href="https://github.com/steelmc/steel"
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className="inline-flex items-center gap-2 text-[#888888] hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <span aria-hidden="true" className="inline-flex w-8 justify-center">↗</span>
          </PixelText>
          <Button
            variant={debug ? 'primary' : 'secondary'}
            size="sm"
            onClick={onToggleDebug}
            className="ml-2"
          >
            GRID DEBUG: {debug ? 'ON' : 'OFF'} [P]
          </Button>
        </nav>
      </Row>
    </header>
  )
}

function SidebarNav() {
  return (
    <aside className="w-full sticky top-[calc(51*var(--pixel))] self-start">
      <BlockCard side="left" variant="dark" padding="p-5 lg:p-6" className="w-full">
        <div className="flex flex-col gap-8">
          <div>
            <PixelText as="div" size="sm" bold className="leading-16 text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-pixel">
              Getting Started
            </PixelText>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              <li>
                <PixelText
                  as="a"
                  href="#"
                  size="sm"
                  className="block font-semibold text-white bg-[#1e1e1e] border-l-2 border-white px-3 py-2"
                >
                  Overview
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#quickstart"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Quickstart
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#configuration"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Configuration
                </PixelText>
              </li>
            </ul>
          </div>

          <div>
            <PixelText as="div" size="sm" bold className="leading-16 text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-pixel">
              Engine & World
            </PixelText>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              <li>
                <PixelText
                  as="a"
                  href="#architecture"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Tokio Multithreading
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#benchmark"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Chunk Generation
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#parameters"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Zero-Copy Packets
                </PixelText>
              </li>
            </ul>
          </div>

          <div>
            <PixelText as="div" size="sm" bold className="leading-16 text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-pixel">
              Server API & Ext
            </PixelText>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              <li>
                <PixelText
                  as="a"
                  href="#"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  WASM Plugins
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Event Pipeline
                </PixelText>
              </li>
              <li>
                <PixelText
                  as="a"
                  href="#"
                  size="sm"
                  className="block text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                >
                  Prometheus Metrics
                </PixelText>
              </li>
            </ul>
          </div>
        </div>
      </BlockCard>
    </aside>
  )
}

function DocHeader() {
  return (
    <div className="pb-6 mb-2">
      {/* Breadcrumbs */}
      <Cluster gap={2} className="text-xs text-[#888888] mb-5">
        <Text as="a" href="#" size="xs" className="text-[#888888] hover:text-white transition-colors">
          Docs
        </Text>
        <span className="text-[#444444]">/</span>
        <Text as="a" href="#" size="xs" className="text-[#888888] hover:text-white transition-colors">
          Server Architecture
        </Text>
        <span className="text-[#444444]">/</span>
        <Text as="span" size="xs" className="text-[#a3a3a3]">
          SteelMC Overview
        </Text>
      </Cluster>

      {/* Doc Badges & Title */}
      <Cluster gap={3} className="mb-4">
        <PixelText size="sm" bold className="inline-block leading-10 bg-[#242424] text-[#a3a3a3] pixel-border-dashed px-3 py-1 rounded">
          v0.4.2
        </PixelText>
        <Badge variant="emerald">RUST MINECRAFT ENGINE</Badge>
      </Cluster>
      <PixelText as="h1" size="3xl" className="mt-2 mb-5">
        SteelMC Server Engine
      </PixelText>
      <Text as="p" size="base" className="text-[#a3a3a3] mb-0">
        High-performance Minecraft Java Edition server written in Rust with parallel chunk pipelines, lock-free entity scheduling, and negligible memory footprint.
      </Text>
    </div>
  )
}

function QuickstartSection() {
  const [isCopied, setIsCopied] = useState(false)

  return (
    <>
      <section id="quickstart" className="py-4">
        <PixelText as="h2" size="2xl" className="mt-3 mb-5">
          1. Quickstart & Installation
        </PixelText>

        <Text as="p" size="sm" className="text-[#e5e5e5] mb-6">
          Install <Code>steel-server</Code> directly using Cargo or pull the official lightweight container image:
        </Text>

        <BlockCard variant="dark" padding="p-0">
          <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
            <PixelText as="div" size="sm" bold className="text-white">
              Terminal
            </PixelText>
            <BlockButton
              variant="white"
              padding="py-1 px-3"
              onClick={() => {
                navigator.clipboard.writeText('cargo install steel-server')
                setIsCopied(true)
                setTimeout(() => setIsCopied(false), 1500)
              }}
            >
              {isCopied ? 'Copied!' : 'Copy'}
            </BlockButton>
          </div>
          <div className="px-4 py-4 text-xs font-mono">
            <p>cargo install steel-server</p>
            <p className="text-[#888888]"># or run with docker</p>
            <p>docker run -p 25565:25565 ghcr.io/steelmc/steel:latest</p>
          </div>
        </BlockCard>
      </section>

      <PixelFrame radius="md" borderColor="white" className="my-4">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
          alt="Random Unsplash"
          className="w-full h-50 object-cover block"
        />
      </PixelFrame>
    </>
  )
}

function ConfigurationSection() {
  const [isConfigCopied, setIsConfigCopied] = useState(false)

  return (
    <section id="configuration" className="py-4">
      <PixelText as="h2" size="2xl" className="mt-3 mb-5">
        2. Configuration
      </PixelText>
      <Text as="p" size="sm" className="text-[#e5e5e5] mb-6">
        Create a <Code>steel.toml</Code> file at the root of your server directory to configure multithreaded workers and networking:
      </Text>

      <BlockCard variant="dark" padding="p-0">
        <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
          <PixelText as="div" size="sm" bold className="text-white">
            steel.toml
          </PixelText>
          <BlockButton
            variant="white"
            padding="py-1 px-3"
            onClick={() => {
              navigator.clipboard.writeText(`[server]\nmotd = "SteelMC - Ultra Fast Rust Minecraft Server"\nport = 25565\nmax_players = 500\nview_distance = 16\ntick_rate = 20\n\n[threading]\nworker_threads = 16\nchunk_gen_threads = 8\nio_threads = 4`)
              setIsConfigCopied(true)
              setTimeout(() => setIsConfigCopied(false), 1500)
            }}
          >
            {isConfigCopied ? 'Copied!' : 'Copy'}
          </BlockButton>
        </div>
        <div className="px-4 py-4 text-xs font-mono whitespace-pre leading-relaxed text-[#e5e5e5]">
          <span className="text-[#888888]">[server]</span>{'\n'}
          <span className="text-cyan-400">motd</span> = <span className="text-emerald-300">&quot;SteelMC - Ultra Fast Rust Minecraft Server&quot;</span>{'\n'}
          <span className="text-cyan-400">port</span> = <span className="text-amber-300">25565</span>{'\n'}
          <span className="text-cyan-400">max_players</span> = <span className="text-amber-300">500</span>{'\n'}
          <span className="text-cyan-400">view_distance</span> = <span className="text-amber-300">16</span>{'\n'}
          <span className="text-cyan-400">tick_rate</span> = <span className="text-amber-300">20</span>{'\n\n'}
          <span className="text-[#888888]">[threading]</span>{'\n'}
          <span className="text-cyan-400">worker_threads</span> = <span className="text-amber-300">16</span>{'\n'}
          <span className="text-cyan-400">chunk_gen_threads</span> = <span className="text-amber-300">8</span>{'\n'}
          <span className="text-cyan-400">io_threads</span> = <span className="text-amber-300">4</span>
        </div>
      </BlockCard>
    </section>
  )
}

function ArchitectureSection() {
  return (
    <section id="architecture" className="py-4">
      <PixelText as="h2" size="2xl" className="mt-3 mb-5">
        3. Architecture & Safety
      </PixelText>
      <Text as="p" size="sm" className="text-[#e5e5e5] mb-6">
        Key performance considerations and concurrency safety guarantees:
      </Text>

      <div className="flex flex-col gap-6 mt-5 mb-7">
        <Card variant="flat" padding={5} className="pixel-border-dashed-left [--pixel-dash-solid-color:#60a5fa] bg-[rgba(96,165,250,0.06)]">
          <div className="flex flex-col gap-3">
            <PixelText as="div" size="sm" bold className="text-white flex items-center gap-2 mb-1">
              💡 Tokio Concurrency Model
            </PixelText>
            <Text as="p" size="sm" className="text-[#e5e5e5] m-0">
              Unlike single-threaded vanilla Java servers, SteelMC offloads chunk generation, packet encryption, and block physics across work-stealing async worker threads without GC pauses.
            </Text>
          </div>
        </Card>

        <Card variant="flat" padding={5} className="pixel-border-dashed-left [--pixel-dash-solid-color:#fbbf24] bg-[rgba(251,191,36,0.06)]">
          <div className="flex flex-col gap-3">
            <PixelText as="div" size="sm" bold className="text-white flex items-center gap-2 mb-1">
              ⚠️ Plugin Compatibility
            </PixelText>
            <Text as="p" size="sm" className="text-[#e5e5e5] m-0">
              Traditional Java bytecode plugins (.jar) require the WebAssembly runtime bridge. Native Rust plugins compiled to WASM provide near-native performance.
            </Text>
          </div>
        </Card>
      </div>
    </section>
  )
}

function BenchmarkSimulatorSection() {
  const [playerCount, setPlayerCount] = useState(120)
  const [viewDistance, setViewDistance] = useState(16)
  const [parallelChunkGen, setParallelChunkGen] = useState(true)
  const [zeroCopyNet, setZeroCopyNet] = useState(true)

  const estimatedMemoryMB = Math.round(28 + playerCount * 0.45 + (viewDistance * viewDistance * 0.08))
  const chunksPerSec = parallelChunkGen ? Math.round(viewDistance * 45 + 320) : Math.round(viewDistance * 8 + 45)
  const tps = 20.0

  return (
    <section id="benchmark" className="py-4">
      <PixelText as="h2" size="2xl" className="mt-3 mb-5">
        4. Server Benchmark Simulator
      </PixelText>
      <Text as="p" size="sm" className="text-[#e5e5e5] mb-6">
        Adjust player loads and view distances below to simulate SteelMC runtime resource consumption:
      </Text>

      <BlockCard variant="dark" padding="p-0">
        <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
          <PixelText as="div" size="sm" bold className="text-white">
            SteelServerMetrics
          </PixelText>
          <Cluster gap={3} align="center">
            <div className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2 py-1 border-1 border-emerald-700/50">
              TPS: {tps.toFixed(1)}
            </div>
            <div className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2 py-1 border-1 border-cyan-700/50">
              RAM: {estimatedMemoryMB} MB
            </div>
          </Cluster>
        </div>

        <div className="p-5 lg:p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Row justify="between" align="center">
              <span className="text-sm font-semibold text-[#e5e5e5]">Active Players:</span>
              <Cluster gap={3} align="center">
                <input
                  type="range"
                  min="10"
                  max="500"
                  value={playerCount}
                  onChange={(e) => setPlayerCount(Number(e.target.value))}
                  className="accent-[#e5e5e5] cursor-pointer w-36"
                />
                <span className="w-12 text-right font-mono text-sm font-semibold">{playerCount}</span>
              </Cluster>
            </Row>

            <Row justify="between" align="center">
              <span className="text-sm font-semibold text-[#e5e5e5]">View Distance:</span>
              <Cluster gap={3} align="center">
                <input
                  type="range"
                  min="8"
                  max="32"
                  value={viewDistance}
                  onChange={(e) => setViewDistance(Number(e.target.value))}
                  className="accent-[#e5e5e5] cursor-pointer w-36"
                />
                <span className="w-12 text-right font-mono text-sm font-semibold">{viewDistance} ch</span>
              </Cluster>
            </Row>
          </div>

          <div className="p-4 bg-[#141414] border-1 border-solid border-zinc-700 font-mono text-xs text-[#a3a3a3] leading-relaxed flex flex-col gap-1">
            <p className="text-emerald-400 m-0">[INFO] Tokio threadpool active with 16 Rayon chunk workers</p>
            <p className="text-[#e5e5e5] m-0">[METRICS] Simulated chunk generation speed: <span className="text-white font-bold">{chunksPerSec} chunks/sec</span></p>
            <p className="text-[#888888] m-0">[NET] Zero-copy packet pipeline: {zeroCopyNet ? 'ENABLED (io_uring)' : 'DISABLED'}</p>
          </div>

          <Cluster gap={6} className="text-xs text-[#888888] pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer hover:text-[#b0b0b0] select-none">
              <input
                type="checkbox"
                checked={parallelChunkGen}
                onChange={(e) => setParallelChunkGen(e.target.checked)}
                className="accent-[#e5e5e5] cursor-pointer w-4 h-4"
              />
              Parallel Chunk Generation
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer hover:text-[#b0b0b0] select-none">
              <input
                type="checkbox"
                checked={zeroCopyNet}
                onChange={(e) => setZeroCopyNet(e.target.checked)}
                className="accent-[#e5e5e5] cursor-pointer w-4 h-4"
              />
              Zero-Copy Networking
            </label>
          </Cluster>
        </div>
      </BlockCard>
    </section>
  )
}

function ConfigReferenceSection() {
  return (
    <section id="parameters" className="py-4">
      <PixelText as="h2" size="2xl" className="mt-3 mb-5 text-[#ffffff]">
        5. Configuration Reference
      </PixelText>
      <Text as="p" size="sm" className="text-[#e5e5e5] mb-6">
        Summary table of server parameters accepted in <Code>steel.toml</Code>:
      </Text>

      <div className="overflow-x-auto mt-6 mb-8">
        <table className="w-full table-fixed border-separate border-spacing-0 text-sm border-1 border-solid border-[#3a3a3a]">
          <colgroup>
            <col style={{ width: 'calc(118 * var(--pixel))' }} />
            <col style={{ width: 'calc(49 * var(--pixel))' }} />
            <col style={{ width: 'calc(48 * var(--pixel))' }} />
            <col style={{ width: 'calc(247 * var(--pixel))' }} />
          </colgroup>
          <thead>
            <tr>
              <th className="p-4 lg:p-4.5 text-left text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                <PixelText size="sm" bold className="inline-block leading-13">Option</PixelText>
              </th>
              <th className="p-4 lg:p-4.5 text-left text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                <PixelText size="sm" bold className="inline-block leading-13">Type</PixelText>
              </th>
              <th className="p-4 lg:p-4.5 text-left text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                <PixelText size="sm" bold className="inline-block leading-13">Default</PixelText>
              </th>
              <th className="p-4 lg:p-4.5 text-left text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                <PixelText size="sm" bold className="inline-block leading-13">Description</PixelText>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-cyan-400 bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                server.motd
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-[#a3a3a3] bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                string
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-amber-300 bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                &quot;SteelMC&quot;
              </td>
              <td className="p-4 lg:p-4.5 text-xs text-[#d4d4d8] bg-[#1e1e1e] border-b-1 border-solid border-[#3a3a3a]">
                Message of the day displayed in the multiplayer server list.
              </td>
            </tr>
            <tr>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-cyan-400 bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                server.port
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-[#a3a3a3] bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                u16
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-amber-300 bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                25565
              </td>
              <td className="p-4 lg:p-4.5 text-xs text-[#d4d4d8] bg-[#181818] border-b-1 border-solid border-[#3a3a3a]">
                TCP and UDP listener port for incoming Minecraft clients.
              </td>
            </tr>
            <tr>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-cyan-400 bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                server.max_players
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-[#a3a3a3] bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                usize
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-amber-300 bg-[#1e1e1e] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                500
              </td>
              <td className="p-4 lg:p-4.5 text-xs text-[#d4d4d8] bg-[#1e1e1e] border-b-1 border-solid border-[#3a3a3a]">
                Maximum concurrent players before rejecting new handshake requests.
              </td>
            </tr>
            <tr>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-cyan-400 bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                threading.worker_threads
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-[#a3a3a3] bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                usize
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-amber-300 bg-[#181818] border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                16
              </td>
              <td className="p-4 lg:p-4.5 text-xs text-[#d4d4d8] bg-[#181818] border-b-1 border-solid border-[#3a3a3a]">
                Tokio async task workers dedicated to packet deserialization and world tick.
              </td>
            </tr>
            <tr>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-cyan-400 bg-[#1e1e1e] border-r-1 border-solid border-[#3a3a3a]">
                threading.io_threads
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-[#a3a3a3] bg-[#1e1e1e] border-r-1 border-solid border-[#3a3a3a]">
                usize
              </td>
              <td className="p-4 lg:p-4.5 font-mono text-xs text-amber-300 bg-[#1e1e1e] border-r-1 border-solid border-[#3a3a3a]">
                4
              </td>
              <td className="p-4 lg:p-4.5 text-xs text-[#d4d4d8] bg-[#1e1e1e]">
                Dedicated epoll/io_uring threads for kernel zero-copy network sockets.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}

function PaginationLinks() {
  return (
    <Row gap={5} distribute className="mt-8 pt-4">
      <a
        href="#"
        className="flex-1 flex flex-col p-5 bg-[#1e1e1e] pixel-border-dashed pixel-border-dashed-hover rounded hover:bg-[#242424] transition-all text-left no-underline gap-2"
      >
        <Text as="span" size="xs" className="text-[#888888]">Previous</Text>
        <PixelText size="base" bold className="text-white">
          ← Overview
        </PixelText>
      </a>
      <a
        href="#"
        className="flex-1 flex flex-col p-5 bg-[#1e1e1e] pixel-border-dashed pixel-border-dashed-hover rounded hover:bg-[#242424] transition-all text-right no-underline gap-2"
      >
        <Text as="span" size="xs" className="text-[#888888]">Next</Text>
        <PixelText size="base" bold className="text-white">
          Multithreaded Chunk Pipeline →
        </PixelText>
      </a>
    </Row>
  )
}

function TableOfContents() {
  return (
    <aside className="w-full sticky top-[calc(51*var(--pixel))] self-start">
      <BlockCard side="right" variant="dark" padding="p-5 lg:p-6" className="w-full">
        <div className="flex flex-col gap-4">
          <PixelText as="div" size="sm" bold className="leading-16 text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-pixel">
            On this page
          </PixelText>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            <li>
              <PixelText as="a" size="sm" href="#quickstart" className="block text-[#888888] hover:text-white transition-colors py-1">
                1. Quickstart
              </PixelText>
            </li>
            <li>
              <PixelText as="a" size="sm" href="#configuration" className="block text-[#888888] hover:text-white transition-colors py-1">
                2. Configuration
              </PixelText>
            </li>
            <li>
              <PixelText as="a" size="sm" href="#architecture" className="block text-[#888888] hover:text-white transition-colors py-1">
                3. Architecture & Safety
              </PixelText>
            </li>
            <li>
              <PixelText as="a" size="sm" href="#benchmark" className="block text-[#888888] hover:text-white transition-colors py-1">
                4. Server Benchmark
              </PixelText>
            </li>
            <li>
              <PixelText as="a" size="sm" href="#parameters" className="block text-[#888888] hover:text-white transition-colors py-1">
                5. Config Reference
              </PixelText>
            </li>
          </ul>
        </div>
      </BlockCard>
    </aside>
  )
}

function Footer() {
  return (
    <footer className="w-full pixel-border-dashed-t px-6 lg:px-10 py-5 flex items-center justify-between text-xs text-[#666666] bg-[#181818]/90 backdrop-blur-sm relative z-10">
      <Text as="span" size="xs" className="text-[#666666]">Last updated for SteelMC v0.4.2</Text>
      <Text
        as="a"
        href="https://github.com/steelmc/steel"
        target="_blank"
        rel="noopener noreferrer"
        size="xs"
        className="text-[#888888] hover:text-white transition-colors"
      >
        Edit this page on GitHub ↗
      </Text>
    </footer>
  )
}
