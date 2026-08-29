# TanStack Start + Turborepo on Cloudflare

_Checked 2026-08-29. In this checkout the app is `apps/docs` (`@pxl/docs`) and the workspace uses npm; substitute those names for another monorepo._

## Decision

Deploy SSR TanStack Start as a **Cloudflare Worker**, not as a Pages project. TanStack lists Workers as its official Cloudflare hosting target, and Cloudflare documents first-party TanStack Start SSR support through `@cloudflare/vite-plugin` ([TanStack hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting), [Cloudflare TanStack Start guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/)).

Pages has a different integration model: Pages uses `pages_build_output_dir` and Pages Functions/`_worker.js`, while `main` is a Workers setting ([Pages Wrangler configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/), [Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)). Cloudflare's current migration guidance says full-stack frameworks using Pages Functions should target Workers instead. Pages is reasonable for a deliberately static/prerendered artifact, but it is not the documented SSR path here ([Pages to Workers migration](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)).

## App package configuration

Keep the Vite and Wrangler configuration in the app package (`apps/docs/`), and declare the app's framework, Cloudflare plugin, and Wrangler dependencies in that package rather than only at the workspace root. This matters because Wrangler's automatic configuration analyzes the directory where it runs and has limited workspace-root dependency detection ([Cloudflare automatic configuration](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/), [Turborepo dependencies](https://turborepo.dev/docs/crafting-your-repository/managing-dependencies)).

Install the deployment dependencies from the app directory:

```bash
cd apps/docs
npm install --save-dev @cloudflare/vite-plugin wrangler
```

The required Vite integration is:

```ts
import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tanstackStart(),
    viteReact(),
  ],
})
```

`name: 'ssr'` assigns the Worker to Vite's SSR environment so it is included in the framework build ([Cloudflare Vite environments](https://developers.cloudflare.com/workers/vite-plugin/reference/vite-environments/)). Keep any other application plugins alongside these three.

Use a Worker Wrangler config such as:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "my-start-worker",
  "compatibility_date": "<current-date>",
  "compatibility_flags": ["nodejs_compat"],
  "main": "@tanstack/react-start/server-entry",
  "observability": { "enabled": true }
}
```

Use the current date for `compatibility_date`. The default TanStack server entry is sufficient for ordinary SSR; point `main` at a custom server entry only when adding Worker-specific handlers such as Queues, Cron, Durable Objects, or Workflows ([TanStack server entry](https://tanstack.com/start/latest/docs/framework/react/guide/server-entry-point)). Do not add `pages_build_output_dir`. With the Cloudflare Vite plugin, `vite build` generates the deployment Wrangler config and derives the asset directory from the client environment, so `assets.directory` normally does not need to be authored manually ([Cloudflare Vite static assets](https://developers.cloudflare.com/workers/vite-plugin/reference/static-assets/), [Cloudflare Vite build/deploy migration](https://developers.cloudflare.com/workers/vite-plugin/reference/migrating-from-wrangler-dev/)).

The official script shape is:

```json
{
  "build": "vite build && tsc --noEmit",
  "preview": "vite preview",
  "deploy": "npm run build && wrangler deploy",
  "cf-typegen": "wrangler types"
}
```

## Turbo build and outputs

With the default TanStack Start Vite output, the app produces `dist/client` and `dist/server` (unless `build.outDir` or the adapter is customized). The current Start package implementation derives those directories as `dist/client` and `dist/server` ([Start output-directory source](https://github.com/TanStack/router/blob/main/packages/start-plugin-core/src/vite/output-directory.ts)). The Cloudflare plugin also writes `.wrangler/deploy/config.json`, which points `wrangler deploy` at the generated environment config ([Cloudflare Vite deploy-config source](https://github.com/cloudflare/workers-sdk/blob/main/packages/vite-plugin-cloudflare/src/deploy-config.ts)).

Register both generated locations as Turbo outputs:

```jsonc
{
  "$schema": "https://turborepo.dev/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".wrangler/deploy/**"]
    }
  }
}
```

Turbo output globs are relative to each package. `dependsOn: ["^build"]` builds workspace dependencies first; `outputs` makes the build artifacts restorable from cache ([Turborepo task configuration](https://turborepo.dev/docs/crafting-your-repository/configuring-tasks)). If the app customizes its output directory, replace `dist/**` with the actual client/server output paths. Do not use Pages's `pages_build_output_dir` for this Worker.

Cloudflare's no-config auto-detection can generate a different `.output/server/index.mjs` / `.output/public` layout. A committed per-app `wrangler.jsonc` makes the manual Vite-plugin path above deterministic; do not mix the auto-config output assumptions into this configuration ([Cloudflare automatic configuration](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/)).

## Exact build and deploy commands

For a local deployment from the app directory, authenticate Wrangler once, then build and deploy:

```bash
cd apps/docs
npx wrangler login        # first time only
npm run build
npm run preview           # optional local Worker-runtime preview
npm run deploy            # this app's script is wrangler deploy
```

The standalone TanStack script is `deploy: npm run build && wrangler deploy`; with the current repository's split Turbo task, the equivalent one-shot command from the monorepo root is:

```bash
npx turbo run deploy --filter=@pxl/docs
```

For an explicit split build/deploy from the monorepo root, use:

```bash
npx turbo run build --filter=@pxl/docs...
(cd apps/docs && npx wrangler deploy)
```

The trailing `...` includes the selected app and its workspace dependencies. Turborepo documents this filter form for running a package with its dependencies ([Turborepo running tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)).

For Cloudflare Workers Builds, create a **Workers** project and set its root directory to `apps/docs`, where the app's `wrangler.jsonc` lives. Cloudflare's monorepo guidance uses this per-Worker root-directory arrangement ([Workers Builds monorepos](https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/)). Since Workers Builds has separate build and deploy fields, use:

```text
Build command:            cd ../.. && npx turbo run build --filter=@pxl/docs...
Deploy command:           npx wrangler deploy
Non-production deploy:   npx wrangler versions upload
```

Those commands are relative to the `apps/docs` root directory; adjust `cd ../..` for a different layout. The split avoids rebuilding: the standalone TanStack `deploy` script combines build plus deploy, whereas the Workers Builds deploy field should invoke Wrangler after the Turbo build. Cloudflare's documented monorepo example likewise uses a package-specific Turbo deploy command; the filtered build plus direct Wrangler form above is the single-app equivalent ([Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)).

If exposing a Turbo `deploy` task instead, make it depend on `build` and set `cache: false`; deploy is an external side effect, not a cacheable artifact.
