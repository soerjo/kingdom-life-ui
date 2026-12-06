<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — kingdom-life-ui

Kingdom Life Church (GKKD-C Satelit Ciledug) public profile/parallax website.
This file is the short operational card only: completed checklists live in git
history, open work lives in GitHub Issues, deep context in
`openspec/config.yaml` + `openspec/specs/`.

## Commands (bun only)

- `bun run dev` — dev server (port 3000)
- `bun run build` — production build (`output: 'standalone'`)
- `bun run lint` — ESLint flat config (`eslint.config.mjs`)
- `bunx tsc --noEmit` — typecheck (no dedicated script)
- `bun run test` — Vitest (`src/__tests__/`, 4 files / 21 tests at baseline) · `bun run test:coverage`

**Gate wajib sebelum PR:** `bun run lint` + `bunx tsc --noEmit` + `bun run test` + `bun run build`
(CI `.github/workflows/ci.yml` runs the same; build step sets `NEXT_PUBLIC_API_URL=""`).

## Stack

- Next.js 16.3.5 App Router, React 19.3, TypeScript strict
- Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme` tokens in `src/app/globals.css`)
- shadcn/ui (Radix) primitives in `src/components/ui` — HeroUI migration is done; do not reintroduce it or other UI libraries
- TanStack Query via `src/providers/query-provider.tsx` (staleTime 60s, no refetch on focus); query keys only via the factory in `src/lib/query-keys.ts`
- `next-themes` (class strategy, system default) + `next-intl` (cookie locale, no URL prefix; `src/i18n/`, en + id)
- Error boundaries exist: `src/app/error.tsx`, `global-error.tsx`, `not-found.tsx`, `loading.tsx`

## Architecture

Feature-based `src/` (barrel `index.ts` per module; import via `@/features/...`, `@/*` → `src/`):

- `src/components/kingdom-life/` — product presentation: `KingdomHeader`/`KingdomFooter`, `StitchCleanParallax` (home), `StitchCommunityPage`, `StitchDailyPage`, `StitchEventsPage`, `StitchProfilePage`
- `src/components/react-bits/` — animated text/cards (`CountUp`, `ShinyText`, `SplitText`, `SpotlightCard`)
- `src/components/ui/` shadcn primitives · `src/components/layouts/` shells (`ss-app-shell.tsx` = global sidebar shell) · `src/components/shadcn-studio/`
- `src/features/` — domain modules (components/hooks/services/types): `auth`, `home`, plus template substrate `examples`, `finance`, `products`
- `src/lib/` api-client (token refresh, empty-response safe) + query-keys factory · `src/providers/` · `src/stores/` (Zustand) · `src/config/` zod env validation (fail-fast server-side) · `src/constants/` routes/API paths · `src/utils/` (`cn`)
- `src/app/` route groups: `(marketing)/` product, `(auth)/` + `(dashboard)/` + `dashboard-v2` template substrate

## Product surface vs template residue

- **Product:** public `(marketing)/` pages — home `/`, `/profil`, `/komunitas`, `/renungan`, `/events`, `/about`, `/blog`, `/contact`, `/faq`, `/gallery`, `/portfolio`, `/schedule`, `/team`. Header nav: Home, About Us (`/profil`), Community, Renungan, Events, Jadwal Ibadah (`/#jadwal-ibadah`), Doa & Konseling (`/#prayer-support`).
- Home metadata is dynamic: `?sesi=<session>` and `?komunitas=<group>` query params tailor title/description (`generateMetadata` in `(marketing)/page.tsx`).
- **Template residue (not product requirements):** `(auth)/` routes, `(dashboard)/`, `dashboard-v2`, `(marketing)/examples/*`, `features/{finance,products,examples}` demo surfaces. Removing them is a separate OpenSpec change — never enshrine demo pages as specs, never delete silently mid-feature.

## Style & tokens

- Geist (sans + mono) via `next/font/google` in root layout; `<html suppressHydrationWarning>` (themes), `<body>` flex-col shell
- Semantic tokens only (`bg-background`, `text-muted-foreground`, `border-border`, chart vars): no hardcoded `zinc-*`/hex, no manual `dark:` overrides; elevation shadow tokens + default shadcn radii live in `globals.css`
- `cn()` from `@/utils` for conditional classes; `AppLink` (`@/components/ui`) for internal/external links
- Copy: public copy is Indonesian-first; localized strings go through next-intl messages (`src/i18n/messages/{id,en}.json`)

## Env & API (template substrate)

- `NEXT_PUBLIC_DUMMY_MODE=true` mocks auth API in dev only — **empty in production**
- Browser calls relative `/api/*`; `next.config.ts` rewrites `/api/:path*` → `${API_PROXY_TARGET}/:path*` (**prefix stripped**; server-side env, default `http://localhost:3000` is a template fallback — never rely on it, verify the real target on the host)
- `NEXT_PUBLIC_API_URL=""` for browser/prod builds (CI does this); env schema is zod-validated fail-fast in `src/config/index.ts`
- Real deployed ports/hosts are verified on the running host — compose/Dockerfile/` .env.example` carry template values (`my-nextjs-template`, `host.docker.internal:5000`, …)

## Auth

Template auth architecture (JWT, token refresh, api-client auth headers/events, route guards) is documented in `AUTH_SYSTEM.md` — read it before touching `src/features/auth/`. It is substrate, not part of the public product surface above.

## Spec-Driven Development (OpenSpec)

This repo uses **OpenSpec** (`@fission-ai/openspec`, schema `spec-driven`, project-scope skills for Hermes + OpenCode; Hermes requires `hermes skills trust`).

Workflow: `/openspec-explore` (optional) → `/openspec-propose <change>` → review artifacts → `/openspec-apply-change` → verify vs acceptance criteria + gates → `/openspec-archive-change` (merges delta specs into `openspec/specs/<capability>/spec.md`).

- Context & rules: `openspec/config.yaml` · Baselines: `openspec/specs/kingdom-life-site/spec.md`, `openspec/specs/agent-docs/spec.md`
- Validate: `openspec validate --specs`, `openspec validate <change>` (via `npx -y @fission-ai/openspec@latest …` unless installed globally); refresh skills with `openspec update` after CLI upgrades
- This card resulted from change `slim-agents-md` (2026-12-07): the nine completed checklists that used to occupy this file (230 checked / 0 open) are retired to git history at `ed9eb6d`.

## Hard rules & known debt

- Preserve the managed Next.js block at the top **verbatim** in every edit (see header).
- Bun only (`bun.lock`); never npm/yarn/pnpm. No raw Stitch markup as pages — adapt designs into `src/components/kingdom-life/` components.
- Visitor-behavior changes go through OpenSpec changes (delta specs + archive); features never edit baselines directly.
- Known debt: `README.md` is still the create-next-app template; package name is still `my-nextjs-template`; lint has 12 pre-existing warnings (a11y/`no-img-element` in Stitch components) — new work must not add warnings; compose/Dockerfile carry template leftovers (see Env above).
