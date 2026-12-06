# Design: Slim AGENTS.md to an operational card

## Context
Current `AGENTS.md` (392 lines at `ed9eb6d`):
- Lines 1–9: managed `BEGIN/END:nextjs-agent-rules` block (verbatim preservation required).
- Lines 11–59: durable card content (Commands, Stack, Architecture, Path alias, Style, Package manager, Auth pointer).
- Lines 61–381: nine completed checklists (HeroUI→shadcn migration, template improvements, upgrade priorities P0–P2, example pages, dashboard design system, SS Blocks wiring, global sidebar shell, MUI-density restyle, Select & Combobox upgrade) — 230 checked / 0 unchecked.
- Lines 383–392: OpenSpec section added by the baseline change (b2b…/PR #3).

## Goals / Non-Goals
- **Goals:** ≤ ~140 physical lines (target ~120 incl. managed block); every durable fact from lines 11–59 retained or corrected; current-state outcomes of checklists summarized in ≤10 lines; managed block byte-identical.
- **Non-Goals:** deleting git history; creating Issues for completed work; touching `src/`, `README.md`, or package metadata.

## Decisions
1. **Retire to git history, not Issues.** All checklist items are checked (grep proof in proposal). Git already preserves them at `ed9eb6d`; Issues are for *open* work.
2. **Card structure mirrors ums-fe/ums-service precedent:** title → Commands → Stack → Architecture → Product surface vs residue → Style/tokens → Env/API → Auth pointer → OpenSpec → Hard rules & known debt.
3. **Correct, don't carry:** "No test framework" → Vitest (`bun run test`, 4 files/21 tests at baseline); gates list CI's four steps; note the unclosed MUI-density marker as further evidence for rebuild-from-facts over patching.
4. **Token/style facts salvaged:** shadcn/Radix + semantic tokens only (no `zinc-*`/manual `dark:`), `cn` from `@/utils`, elevation shadow tokens + default shadcn radii in `globals.css`, `queryKeys` factory, error boundaries exist, zod fail-fast env in `src/config`, `next-themes`, cookie-based next-intl (no URL prefix), `SsAppShell` global shell — each one line, pointed at its code home.
5. **Kingdom specifics join the card** (from `openspec/config.yaml` facts): `kingdom-life/` + `react-bits/` components, marketing routes/header nav, dynamic `?sesi=`/`?komunitas=` metadata, rewrite strips `/api` prefix, template-residue warning.

## Risks / Trade-offs
- Over-pruning a fact an agent needs → mitigation: disposition map below + verify task re-greps old headings/facts.
- Managed-block drift → mitigation: copy lines 1–9 verbatim; verify with `sed -n '1,9p'` diff against `git show ed9eb6d:AGENTS.md` head.

## Disposition map (old → new card)
| Old section | Disposition |
|---|---|
| Managed Next block (1–9) | Keep verbatim at top |
| Commands/Stack/Architecture/Alias/Style/Bun (11–55) | Keep, corrected (tests exist; kingdom folders added) |
| Auth System pointer (57–59) | Keep 2-line pointer to `AUTH_SYSTEM.md` |
| HeroUI→shadcn checklist (61–109) | Retire to git; outcome = Stack line (shadcn/Radix done) |
| Template improvements (111–183) | Retire; outcomes salvaged (api-client parse, queryKeys, tokens, boundaries, rewrites, zod env, CI, themes, Vitest, husky) |
| Upgrade priorities (185–234) | Retire; outcomes = Commands/gates + pinned runner note in operations facts |
| Example pages (236–294) | Retire; residue note (examples are template substrate) |
| Dashboard design system (296–344) | Retire; outcome = tokens line (globals.css) + residue note |
| SS Blocks / sidebar shell (346–363) | Retire; outcome = SsAppShell architecture line |
| MUI-density + Select upgrade (365–381) | Retire; outcome = elevation/radii token line |
| OpenSpec section (383–392) | Keep, absorbed into card's OpenSpec section |

## Verification
- `openspec validate slim-agents-md` passes; `openspec validate --specs` passes after archive.
- Managed block identical: diff of first 9 lines vs `ed9eb6d`.
- Line count ≤140; `src/` diff empty; gates unchanged (docs-only): `bun run lint` still 0 errors baseline (CI re-runs full gates on PR).
