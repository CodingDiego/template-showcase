# template-showcase

Guide for coding agents working in this repo.

## Stack

- Shape: Turborepo
- Frontend: React + Vite
- Backend: Hono
- Package manager: bun
- Lint / format: oxlint + oxfmt
- Unit tests: bun test
- E2E tests: Flashwright
- Database: Postgres + Drizzle
- Auth: None
- API layer: tRPC
- Deploy: Cloudflare (auto-deploy)

## Layout

- `apps/web`: web.
- `apps/api`: api. Server code in `apps/api/src`; every `/api/*` request goes through `handler.ts`.

## Commands

- Install: `bun install`
- Dev: `bun run dev`
- lint: `bun run lint`
- format: `bun run format`
- build: `bun run build`
- typecheck: `bun run typecheck`
- test: `bun run test`
- test:e2e: `bun run test:e2e`

## Rules

- Use bun for every install and script; don't mix package managers.
- Run lint, typecheck and tests before you finish a change.
- Add env vars to `.env.example` and to the schema in `env.ts`; never commit `.env`.
- New API features go in `modules/<feature>/` following ARCHITECTURE.md.
