# monorepo-api-blank

A minimal full-stack TypeScript monorepo starter: a [Hono](https://hono.dev) REST API, a React web app, and a shared package, all managed with [Bun](https://bun.sh) workspaces and orchestrated by [Turborepo](https://turborepo.com).

The template ships with a tiny product catalog example: the API exposes a list of products, and the shared package holds the types and helpers used by both apps.

## Tech Stack

| Area | Tool |
| --- | --- |
| Runtime & package manager | [Bun](https://bun.sh) |
| Task runner | [Turborepo](https://turborepo.com) |
| Language | TypeScript (strict mode) |
| API | [Hono](https://hono.dev), [Zod](https://zod.dev) |
| Web | React 19, bundled with `bun build` |
| Linting | [oxlint](https://oxc.rs) |
| Tests | `bun test` |

## Project Structure

```
.
├── apps/
│   ├── api/              # @monorepo/api: Hono REST API (port 3001)
│   │   └── src/index.ts
│   └── web/              # @monorepo/web: React front end (port 3000)
│       ├── index.html
│       └── src/
│           ├── main.tsx
│           └── app.tsx
├── packages/
│   └── shared/           # @monorepo/shared: types and helpers used by both apps
├── package.json          # Workspaces and root scripts
├── turbo.json            # Turborepo task pipeline
└── tsconfig.json         # Base TypeScript config extended by each package
```

### Workspaces

- **`@monorepo/api`**: a Hono server that serves the product catalog and allows CORS requests from the web app (`http://localhost:3000`).
- **`@monorepo/web`**: a React single-page app, served by Bun during development.
- **`@monorepo/shared`**: code shared between the API and the web app. It is consumed through the `@monorepo/shared/price` and `@monorepo/shared/product` entry points.

## Prerequisites

- [Bun](https://bun.sh) (the repo pins `bun@1.4.4` in `packageManager`)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Speeder7500/monorepo-api-blank.git
cd monorepo-api-blank

# Install all workspace dependencies
bun install

# Start every app in development mode
bun run dev
```

Once running:

- Web app: <http://localhost:3000>
- API: <http://localhost:3001>

## Scripts

Run these from the repository root. Turborepo runs the matching script in every workspace that defines it.

| Command | Description |
| --- | --- |
| `bun run dev` | Start all apps in watch mode (shared package is built first) |
| `bun run build` | Build all packages and apps |
| `bun run typecheck` | Type-check every workspace |
| `bun run test` | Run the tests (dependencies are built first) |
| `bun run lint` | Lint every workspace with oxlint |

To target a single workspace, use Turborepo's filter:

```bash
bunx turbo run dev --filter=@monorepo/api
```

## API

Base URL: `http://localhost:3001`

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/products` | Returns the list of products as JSON |

Example response:

```json
[
  { "id": "p1", "name": "Café en grains 1 kg", "priceCents": 1890 },
  { "id": "p2", "name": "Thé vert 100 g", "priceCents": 650 }
]
```

Prices are stored as integers in cents (`priceCents`).

## Configuration

| Variable | Used by | Description |
| --- | --- | --- |
| `API_URL` | `build` task | Declared in `turbo.json` so that changing it invalidates the build cache. Set it to the public URL of the API when building the web app. |

## Build Pipeline

Defined in `turbo.json`:

- `build` depends on the build of its dependencies (`^build`) and caches the `dist/**` output.
- `dev` depends on dependency builds, is never cached, and runs as a persistent task.
- `typecheck` and `test` run after their dependencies so shared code is always up to date.

## Adding a New Package

1. Create a folder in `apps/` or `packages/` with its own `package.json`.
2. Name it `@monorepo/<name>` and add a `tsconfig.json` that extends `../../tsconfig.json`.
3. Depend on other workspaces with `"@monorepo/shared": "workspace:*"`.
4. Run `bun install` from the root to link it.
