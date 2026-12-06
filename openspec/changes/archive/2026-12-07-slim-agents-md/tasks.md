# Tasks: Slim AGENTS.md to an operational card

## 1. Rewrite AGENTS.md
- [X] 1.1 Preserve managed Next.js block (lines 1–9 at `ed9eb6d`) verbatim at top — byte-identical (spliced from `ed9eb6d`, diff empty)
- [X] 1.2 Write card sections: Commands/gates, Stack, Architecture, Product surface vs template residue, Style/tokens, Env/API, Auth pointer, OpenSpec workflow, Hard rules & known debt
- [X] 1.3 Salvage current-state outcomes from retired checklists (shadcn done, queryKeys factory, boundaries, zod env, themes, cookie i18n, SsAppShell, elevation tokens) — one line each with code home
- [X] 1.4 Correct stale facts (Vitest exists; gates include `bun run test`)

## 2. Migrate open work (expected: none)
- [X] 2.1 Verify checklist state (230 checked / 0 unchecked at `ed9eb6d`, grep) (baseline proof: 230 checked / 0 unchecked at `ed9eb6d`)
- [X] 2.2 No unchecked items exist — no Issues created (completed history lives in git at `ed9eb6d`)

## 3. Verify
- [X] 3.1 `openspec validate slim-agents-md` passes
- [X] 3.2 Managed block diff empty; 88 lines; `src/` diff empty
- [X] 3.3 Spot-checks pass (`package.json` test script, kingdom-life components, `src/lib/query-keys.ts`, `src/config/index.ts`, `AUTH_SYSTEM.md`, `openspec/config.yaml`) (scripts in `package.json`, `src/components/kingdom-life/`, `src/lib/query-keys.ts`, `src/config/index.ts`, `AUTH_SYSTEM.md` exists)

## 4. Archive & PR
- [X] 4.1 Archived via `openspec archive slim-agents-md -y` → `2026-12-07-slim-agents-md`; `agent-docs` +4 requirements merged; `validate --specs` 2 passed
- [X] 4.2 Committed + pushed on `docs/slim-agents-md`; PR with evidence opened (merge on approval)
