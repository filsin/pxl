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
  Paragraph,
  PixelText,
  Code,
  Divider,
  PixelBlast,
  PixelFrame,
} from '../pixel-grid'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { debug, toggleDebug } = usePixelGrid()
  const [playerCount, setPlayerCount] = useState(120)
  const [viewDistance, setViewDistance] = useState(16)
  const [parallelChunkGen, setParallelChunkGen] = useState(true)
  const [zeroCopyNet, setZeroCopyNet] = useState(true)
  const [isCopied, setIsCopied] = useState(false)
  const [isConfigCopied, setIsConfigCopied] = useState(false)

  // Computed benchmark estimations for SteelMC vs Vanilla JVM
  const estimatedMemoryMB = Math.round(28 + playerCount * 0.45 + (viewDistance * viewDistance * 0.08))
  const chunksPerSec = parallelChunkGen ? Math.round(viewDistance * 45 + 320) : Math.round(viewDistance * 8 + 45)
  const tps = 20.0

  return (
    <Column gap={0} className="min-h-screen w-full bg-[#1A1A1A] text-[#e5e5e5] relative">
      {/* Full Viewport Background Shader */}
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

      {/* Full Width Sticky Header Navbar */}
      <header className="sticky top-0 z-50 w-full pixel-border-dashed-b bg-[#1a1a1a]/95 backdrop-blur-md px-6 lg:px-10 py-5 pb-6">
        <Row justify="between" align="start">
          <a
            href="#"
            className="font-block text-[calc(20*var(--pixel))] leading-[calc(20*var(--pixel))] font-bold text-white tracking-normal [font-smooth:never] [-webkit-font-smoothing:none]"
          >
            SteelMC
          </a>
          <nav className="flex items-center gap-6 lg:gap-7 mt-2 font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))]">
            <a href="#" className="font-semibold text-white">
              Docs
            </a>
            <a href="#" className="text-[#888888] hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#" className="text-[#888888] hover:text-white transition-colors">
              Benchmarks
            </a>
            <a
              href="https://github.com/steelmc/steel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#888888] hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <span aria-hidden="true" className="inline-flex w-[calc(8*var(--pixel))] justify-center">↗</span>
            </a>
            <Button
              variant={debug ? 'primary' : 'secondary'}
              size="sm"
              onClick={toggleDebug}
              className="ml-2"
            >
              GRID DEBUG: {debug ? 'ON' : 'OFF'} [P]
            </Button>
          </nav>
        </Row>
      </header>

      {/* 3-Column Layout with 3D BlockCard Sidebars and Generous Breathing Space */}
      <div className="pixel-page-layout gap-8 lg:gap-12 xl:gap-16 p-4 lg:p-8 pb-16 flex-1 w-full max-w-[calc(1033*var(--pixel))] mx-auto relative z-10 items-start">
        {/* Left Navigation Sidebar in BlockCard */}
        <aside className="w-full sticky top-[calc(51*var(--pixel))] self-start">
          <BlockCard side="left" variant="dark" padding="p-5 lg:p-6" className="w-full">
            <div className="flex flex-col gap-8">
              <div>
                <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(16*var(--pixel))] font-bold text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-[var(--pixel)] [font-smooth:never] [-webkit-font-smoothing:none]">
                  Getting Started
                </div>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li>
                    <a
                      href="#"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-semibold text-white bg-[#1e1e1e] border-l-2 border-white px-3 py-2"
                    >
                      Overview
                    </a>
                  </li>
                  <li>
                    <a
                      href="#quickstart"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Quickstart
                    </a>
                  </li>
                  <li>
                    <a
                      href="#configuration"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Configuration
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(16*var(--pixel))] font-bold text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-[var(--pixel)] [font-smooth:never] [-webkit-font-smoothing:none]">
                  Engine & World
                </div>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li>
                    <a
                      href="#architecture"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Tokio Multithreading
                    </a>
                  </li>
                  <li>
                    <a
                      href="#benchmark"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Chunk Generation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#parameters"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Zero-Copy Packets
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(16*var(--pixel))] font-bold text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-[var(--pixel)] [font-smooth:never] [-webkit-font-smoothing:none]">
                  Server API & Ext
                </div>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li>
                    <a
                      href="#"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      WASM Plugins
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Event Pipeline
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#a3a3a3] hover:text-white hover:bg-[#222222] px-3 py-2 transition-all"
                    >
                      Prometheus Metrics
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </BlockCard>
        </aside>

        {/* Center Main Content - Lowered with pt-5 lg:pt-6 to perfectly align with sidebar/ToC content */}
        <main className="min-w-0 max-w-[calc(507*var(--pixel))] mx-auto flex flex-col gap-2 relative z-10 w-full px-1 lg:px-4 pt-5 lg:pt-6">
          {/* Breadcrumbs */}
          <Cluster gap={2} className="text-xs text-[#888888] mb-5">
            <a href="#" className="hover:text-white transition-colors">
              Docs
            </a>
            <span className="text-[#444444]">/</span>
            <a href="#" className="hover:text-white transition-colors">
              Server Architecture
            </a>
            <span className="text-[#444444]">/</span>
            <span className="text-[#a3a3a3]">SteelMC Overview</span>
          </Cluster>

          {/* Doc Header */}
          <div className="pb-6 mb-2">
            <Cluster gap={3} className="mb-4">
              <span className="inline-block font-block text-[calc(10*var(--pixel))] leading-[calc(10*var(--pixel))] font-bold bg-[#242424] text-[#a3a3a3] pixel-border-dashed px-3 py-1 rounded">
                v0.4.2
              </span>
              <Badge variant="emerald">RUST MINECRAFT ENGINE</Badge>
            </Cluster>
            <h1 className="font-block text-[calc(20*var(--pixel))] lg:text-[calc(30*var(--pixel))] font-bold text-white leading-[calc(24*var(--pixel))] lg:leading-[calc(30*var(--pixel))] mt-2 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              SteelMC Server Engine
            </h1>
            <Paragraph className="text-[calc(11*var(--pixel))] text-[#a3a3a3] leading-relaxed mb-0">
              High-performance Minecraft Java Edition server written in Rust with parallel chunk pipelines, lock-free entity scheduling, and negligible memory footprint.
            </Paragraph>
          </div>

          <Divider dashed />

          {/* Doc Sections */}
          <section id="quickstart" className="py-4">
            <h2 className="font-block text-[calc(20*var(--pixel))] font-bold text-white leading-[calc(20*var(--pixel))] mt-3 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              1. Quickstart & Installation
            </h2>

            <Paragraph className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed mb-6">
              Install <Code>steel-server</Code> directly using Cargo or pull the official lightweight container image:
            </Paragraph>

            <BlockCard variant="dark" padding="p-0">
              <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
                <p className="font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white [font-smooth:never] [-webkit-font-smoothing:none] m-0">
                  Terminal
                </p>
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

          <PixelFrame radius="xs" borderColor="white" className="my-4">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
              alt="Random Unsplash"
              className="w-full h-auto block"
            />
          </PixelFrame>

          <Divider dashed />

          <section id="configuration" className="py-4">
            <h2 className="font-block text-[calc(20*var(--pixel))] font-bold text-white leading-[calc(20*var(--pixel))] mt-3 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              2. Configuration
            </h2>
            <Paragraph className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed mb-6">
              Create a <Code>steel.toml</Code> file at the root of your server directory to configure multithreaded workers and networking:
            </Paragraph>

            <BlockCard variant="dark" padding="p-0">
              <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
                <p className="font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white [font-smooth:never] [-webkit-font-smoothing:none] m-0">
                  steel.toml
                </p>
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

          <Divider dashed />

          <section id="architecture" className="py-4">
            <h2 className="font-block text-[calc(20*var(--pixel))] font-bold text-white leading-[calc(20*var(--pixel))] mt-3 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              3. Architecture & Safety
            </h2>
            <Paragraph className="text-[0.975rem] text-[#e5e5e5] leading-relaxed mb-6">
              Key performance considerations and concurrency safety guarantees:
            </Paragraph>

            <div className="flex flex-col gap-6 mt-5 mb-7">
              <Card variant="flat" padding={5} className="pixel-border-dashed-left [--pixel-dash-solid-color:#60a5fa] bg-[rgba(96,165,250,0.06)]">
                <div className="flex flex-col gap-3">
                  <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white flex items-center gap-2 mb-1 [font-smooth:never] [-webkit-font-smoothing:none]">
                    💡 Tokio Concurrency Model
                  </div>
                  <p className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed m-0">
                    Unlike single-threaded vanilla Java servers, SteelMC offloads chunk generation, packet encryption, and block physics across work-stealing async worker threads without GC pauses.
                  </p>
                </div>
              </Card>

              <Card variant="flat" padding={5} className="pixel-border-dashed-left [--pixel-dash-solid-color:#fbbf24] bg-[rgba(251,191,36,0.06)]">
                <div className="flex flex-col gap-3">
                  <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white flex items-center gap-2 mb-1 [font-smooth:never] [-webkit-font-smoothing:none]">
                    ⚠️ Plugin Compatibility
                  </div>
                  <p className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed m-0">
                    Traditional Java bytecode plugins (.jar) require the WebAssembly runtime bridge. Native Rust plugins compiled to WASM provide near-native performance.
                  </p>
                </div>
              </Card>
            </div>
          </section>

          <Divider dashed />

          {/* Embedded Interactive Benchmark Component in BlockCard */}
          <section id="benchmark" className="py-4">
            <h2 className="font-block text-[calc(20*var(--pixel))] font-bold text-white leading-[calc(20*var(--pixel))] mt-3 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              4. Server Benchmark Simulator
            </h2>
            <Paragraph className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed mb-6">
              Adjust player loads and view distances below to simulate SteelMC runtime resource consumption:
            </Paragraph>

            <BlockCard variant="dark" padding="p-0">
              <div className="flex flex-row justify-between items-center px-4 py-2 border-b-1 border-[#404040]">
                <p className="font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white [font-smooth:never] [-webkit-font-smoothing:none] m-0">
                  SteelServerMetrics
                </p>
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

          <Divider dashed />

          {/* API Table */}
          <section id="parameters" className="py-4">
            <h2 className="font-block text-[calc(20*var(--pixel))] font-bold text-[#ffffff] leading-[calc(20*var(--pixel))] mt-3 mb-5 [font-smooth:never] [-webkit-font-smoothing:none]">
              5. Configuration Reference
            </h2>
            <Paragraph className="text-[calc(10*var(--pixel))] text-[#e5e5e5] leading-relaxed mb-6">
              Summary table of server parameters accepted in <Code>steel.toml</Code>:
            </Paragraph>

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
                    <th className="p-4 lg:p-4.5 text-left font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a] [font-smooth:never] [-webkit-font-smoothing:none]">
                      Option
                    </th>
                    <th className="p-4 lg:p-4.5 text-left font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a] [font-smooth:never] [-webkit-font-smoothing:none]">
                      Type
                    </th>
                    <th className="p-4 lg:p-4.5 text-left font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a] [font-smooth:never] [-webkit-font-smoothing:none]">
                      Default
                    </th>
                    <th className="p-4 lg:p-4.5 text-left font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] font-bold text-white bg-[#222222] border-b-1 border-r-1 border-solid border-[#3a3a3a] [font-smooth:never] [-webkit-font-smoothing:none]">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">worker_threads</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <span className="font-mono text-xs text-[#a3a3a3] bg-[#282828] px-2 py-1 rounded border-1 border-solid border-[#3a3a3a]">integer</span>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">auto</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-solid border-[#3a3a3a] text-[#e5e5e5] leading-relaxed">
                      Number of Tokio async worker threads for packet parsing and game ticks.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">chunk_gen_threads</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <span className="font-mono text-xs text-[#a3a3a3] bg-[#282828] px-2 py-1 rounded border-1 border-solid border-[#3a3a3a]">integer</span>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">8</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-solid border-[#3a3a3a] text-[#e5e5e5] leading-relaxed">
                      Dedicated Rayon threadpool size for procedural terrain generation.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">view_distance</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <span className="font-mono text-xs text-[#a3a3a3] bg-[#282828] px-2 py-1 rounded border-1 border-solid border-[#3a3a3a]">integer</span>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">16</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-b-1 border-solid border-[#3a3a3a] text-[#e5e5e5] leading-relaxed">
                      Chunk render distance radius sent to connected clients.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 lg:p-4.5 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">tick_rate</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 border-r-1 border-solid border-[#3a3a3a]">
                      <span className="font-mono text-xs text-[#a3a3a3] bg-[#282828] px-2 py-0.5 rounded border-1 border-solid border-[#3a3a3a]">integer</span>
                    </td>
                    <td className="p-4 lg:p-4.5 border-r-1 border-solid border-[#3a3a3a]">
                      <Code mode="block">20</Code>
                    </td>
                    <td className="p-4 lg:p-4.5 text-[#e5e5e5] leading-relaxed">
                      Target server ticks per second (TPS) for world physics and entity state.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <Divider dashed />

          {/* Pagination Links */}
          <Row gap={5} distribute className="mt-8 pt-4">
            <a
              href="#"
              className="flex-1 flex flex-col p-5 bg-[#1e1e1e] pixel-border-dashed pixel-border-dashed-hover rounded hover:bg-[#242424] transition-all text-left no-underline gap-2"
            >
              <span className="text-xs text-[#888888]">Previous</span>
              <PixelText size="base" bold className="text-white">
                ← Overview
              </PixelText>
            </a>
            <a
              href="#"
              className="flex-1 flex flex-col p-5 bg-[#1e1e1e] pixel-border-dashed pixel-border-dashed-hover rounded hover:bg-[#242424] transition-all text-right no-underline gap-2"
            >
              <span className="text-xs text-[#888888]">Next</span>
              <PixelText size="base" bold className="text-white">
                Multithreaded Chunk Pipeline →
              </PixelText>
            </a>
          </Row>
        </main>

        {/* Right Sidebar: Table of Contents (ToC) in BlockCard */}
        <aside className="w-full sticky top-[calc(51*var(--pixel))] self-start">
          <BlockCard side="right" variant="dark" padding="p-5 lg:p-6" className="w-full">
            <div className="flex flex-col gap-4">
              <div className="font-block text-[calc(10*var(--pixel))] leading-[calc(16*var(--pixel))] font-bold text-white pixel-border-dashed-b [--pixel-dash-color:#444444] pb-2 mb-4 tracking-[var(--pixel)] [font-smooth:never] [-webkit-font-smoothing:none]">
                On this page
              </div>
              <ul className="flex flex-col gap-3 list-none p-0 m-0">
                <li>
                  <a href="#quickstart" className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#888888] hover:text-white transition-colors py-1">
                    1. Quickstart
                  </a>
                </li>
                <li>
                  <a href="#configuration" className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#888888] hover:text-white transition-colors py-1">
                    2. Configuration
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#888888] hover:text-white transition-colors py-1">
                    3. Architecture & Safety
                  </a>
                </li>
                <li>
                  <a href="#benchmark" className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#888888] hover:text-white transition-colors py-1">
                    4. Server Benchmark
                  </a>
                </li>
                <li>
                  <a href="#parameters" className="block font-block text-[calc(10*var(--pixel))] leading-[calc(12*var(--pixel))] text-[#888888] hover:text-white transition-colors py-1">
                    5. Config Reference
                  </a>
                </li>
              </ul>
            </div>
          </BlockCard>
        </aside>
      </div>

      {/* Full Width Footer */}
      <footer className="w-full pixel-border-dashed-t px-6 lg:px-10 py-5 flex items-center justify-between text-xs text-[#666666] bg-[#181818]/90 backdrop-blur-sm relative z-10">
        <span>Last updated for SteelMC v0.4.2</span>
        <a href="https://github.com/steelmc/steel" target="_blank" rel="noopener noreferrer" className="text-[#888888] hover:text-white transition-colors">
          Edit this page on GitHub ↗
        </a>
      </footer>
    </Column>
  )
}
