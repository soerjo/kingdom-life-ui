# Proposal: Harmonize navigation (menu bar)

## Why
Exploration (2026-12-07) proved the main menu is inconsistent: the header mixes
5 Kingdom pages + 2 home anchors; the footer defines its own overlapping set
(adding `/#pemuridan`); `/about` and `/schedule` exist only as generic template
pages duplicating real Kingdom surfaces (`/profil`, home Jadwal Ibadah section);
several plausible church pages (`/contact`, `/team`, `/gallery`, `/faq`,
`/blog`, `/portfolio`) are orphaned template blocks not linked anywhere; the
header has no mobile menu; and no `sitemap.ts`/`robots.ts` exists.

## What Changes
- **Single navigation source**: one shared definition consumed by header and
  footer (no more copy-paste drift). Primary labels unified in **English**
  (owner decision): Home, About Us, Community, Devotion, Events,
  Worship Schedule, Prayer & Counseling.
- **`/about` and `/schedule` become their own Kingdom pages** (owner decision):
  rebuilt as `kingdom-life` components like `/events`/`/profil`, instead of
  generic `shadcn-studio` blocks. Header "About Us" → `/about`;
  "Worship Schedule" → `/schedule` (real page, no longer only a home anchor).
- **Mobile menu**: header gains a hamburger menu rendering the same nav items.
- **Discoverability**: add `app/sitemap.ts` + `app/robots.ts` listing only the
  canonical product pages (home, about, profil, komunitas, renungan, events,
  schedule).
- Phase 2 (separate future changes, owner decision): convert orphan generic
  pages (`/contact`, `/team`, `/gallery`, `/faq`, `/blog`, `/portfolio`) into
  Kingdom church-content pages, one change per page. Phase 3: template-residue
  cleanup. Neither is in this change.

## Capabilities
### New Capabilities
- None (navigation behavior belongs to the existing site capability).

### Modified Capabilities
- `kingdom-life-site`: navigation requirement rewritten (English labels,
  single source, `/about` + `/schedule` as Kingdom pages, mobile menu,
  sitemap/robots).

## Impact
- Likely files: new `src/components/kingdom-life/navigation.ts`;
  `KingdomHeader.tsx` (source + mobile menu), `KingdomFooter.tsx` (source);
  new `StitchAboutPage.tsx` + `StitchSchedulePage.tsx`;
  `src/app/(marketing)/about/page.tsx`, `schedule/page.tsx` (metadata + component);
  new `src/app/sitemap.ts`, `src/app/robots.ts`. No new dependencies.
- Out of scope: route renames (paths `/komunitas`, `/renungan`, `/events`
  unchanged), Phase-2 page conversions, template-residue removal, copy rewrites
  beyond reusing existing home/profil content for about/schedule.
- **Assumptions to confirm at review:** (1) label translations Devotion /
  Worship Schedule / Prayer & Counseling; (2) `/profil` leaves the header
  (About Us → `/about` instead) but stays a live page linked from home story,
  footer "Our Story", and cross-linked from `/about`, to avoid two About
  entries in the primary menu; (3) schedule/about content is sourced from
  existing home Jadwal Ibadah + profil/story content — no invented times/history.
