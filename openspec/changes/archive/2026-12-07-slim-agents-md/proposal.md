# Proposal: Slim AGENTS.md to an operational card

## Why
`AGENTS.md` is 392 lines / 45 KB. Lines 11–59 are durable operational facts; lines 61–381 are nine completed migration/template checklists (230 items checked, **0 unchecked** — verified by grep). Completed checklists masquerading as instructions bloat every agent session's context and go stale (e.g. line 17 still claims "No test framework is configured" although Vitest + 4 test files / 21 tests exist; the MUI-density marker block is not even closed before the next BEGIN marker).

## What Changes
- Rewrite `AGENTS.md` as a ~120-line operational card: managed Next.js block preserved verbatim, commands/gates, stack, architecture/folders, product surface vs template residue, style/tokens, env/API notes, auth pointer, OpenSpec workflow, hard rules, known debt.
- Salvage only current-state facts from the retired checklists that are still true in code (shadcn migration done, `cn` from `@/utils`, semantic tokens, `queryKeys` factory, error boundaries, zod env validation, `next-themes`, cookie-based i18n, `SsAppShell`, elevation/token conventions).
- Correct stale facts (test framework exists: Vitest; gates include `bun run test`).
- Retire completed checklist sections to git history. **No GitHub Issues are created**: verification shows 0 unchecked items, so there is nothing open to migrate; creating issues for finished history would be noise. Future transient checklists go to GitHub Issues per the `agent-docs` requirement.
- No application code changes (`src/` untouched); `AUTH_SYSTEM.md` remains the auth deep-dive (linked, not duplicated).

## Capabilities
### New Capabilities
- `agent-docs`: operational-card contract for `AGENTS.md` in this repo.

### Modified Capabilities
- None (visitor-facing `kingdom-life-site` behavior unchanged).

## Impact
- Affects: `AGENTS.md` only (plus this change folder; archive merges the `agent-docs` delta into `openspec/specs/agent-docs/spec.md`).
- Out of scope: slimming/rewriting `README.md`, package rename (`my-nextjs-template`), template-residue removal, lint-warning cleanup — all separate future changes.
- Risk: accidental loss of a durable fact or of the managed Next.js block — mitigated by the design.md disposition map and verification tasks (verbatim block check, section coverage check).
