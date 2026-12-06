# Design: Harmonize navigation

## Context
- Header (`KingdomHeader.tsx`): local `navLinks` array, 7 items (5 pages +
  `/#jadwal-ibadah`, `/#prayer-support`), no mobile toggle (horizontal scroll row).
- Footer (`KingdomFooter.tsx`): separate hard-coded columns; NAVIGASI mirrors
  the 5 pages with longer labels, PELAYANAN & DOA adds `/#pemuridan` (anchor
  verified present in `StitchCleanParallax.tsx`, alongside `jadwal-ibadah`,
  `prayer-support`, `community`, `devotional`, `events`, `hero`, `story`).
- Product pages self-render header/footer (marketing layout is a bare div);
  Kingdom pages: `/` StitchCleanParallax, `/profil` StitchProfilePage,
  `/komunitas` StitchCommunityPage, `/renungan` StitchDailyPage,
  `/events` StitchEventsPage. `/about`/`/schedule` currently render generic
  `shadcn-studio` blocks (about-us-page-01, user-schedule-03).
- No `sitemap.ts`/`robots.ts` anywhere.

## IA before → after (primary header, English labels)
| Before | After |
|---|---|
| Home → `/` | Home → `/` |
| About Us → `/profil` | About Us → `/about` (new Kingdom page) |
| Community → `/komunitas` | Community → `/komunitas` |
| Renungan → `/renungan` | Devotion → `/renungan` |
| Events → `/events` | Events → `/events` |
| Jadwal Ibadah → `/#jadwal-ibadah` | Worship Schedule → `/schedule` (new Kingdom page) |
| Doa & Konseling → `/#prayer-support` | Prayer & Counseling → `/#prayer-support` |

Footer: NAVIGASI mirrors the 7 primary items; resources column keeps
Discipleship Pathway (`/#pemuridan`) + Our Story (`/profil`) from the same
single source file. `/profil` therefore stays reachable (home story section,
footer, `/about` cross-link) without duplicating "About" in the primary menu.

## Decisions
1. **One source:** `src/components/kingdom-life/navigation.ts` exports
   `PRIMARY_NAV` (label/href) and `FOOTER_RESOURCES`; header + footer map the
   same constants. Active-state logic stays in the header (`usePathname`).
2. **Own pages, reused truth:** `StitchAboutPage` is built from the existing
   profil/story content (no invented history); `StitchSchedulePage` reuses the
   home Jadwal Ibadah sessions content (Sesi Ibadah Umum / Sekolah Minggu /
   Way-Ex) — extract shared data if duplication would result, never invent times.
   Both pages follow the StitchEventsPage pattern (own KingdomHeader/Footer,
   `generateMetadata`), replacing the shadcn-studio blocks wholesale.
3. **Mobile:** header (`'use client'` already) gets a hamburger toggle rendering
   `PRIMARY_NAV` in a dropdown panel; desktop row unchanged.
4. **Sitemap/robots:** `src/app/sitemap.ts` lists the 7 canonical URLs
   (base from `NEXT_PUBLIC_APP_URL`, fallback `http://localhost:3000`, trailing
   slash trimmed); `robots.ts` allows all + references the sitemap. Orphan
   template pages stay out of the sitemap until Phase 2 promotes them.
5. **No route renames** in this change (SEO/link stability); labels only.

## Risks / Trade-offs
- `/profil` leaving the header: mitigated by footer/home links + cross-link;
  flagged as review assumption #2 in proposal.
- Anchor `/#jadwal-ibadah` remains on home (deep links keep working); the
  schedule page links back to it where the full session detail lives.
- `/about` vs `/profil` content overlap: `/about` = welcome/story/vision
  narrative; `/profil` = church identity/profile detail. Cross-link both ways.

## Verification
- `openspec validate harmonize-navigation`; gates: lint (12-warning baseline,
  no new warnings), `bunx tsc --noEmit`, `bun run test`, `bun run build`
  (`NEXT_PUBLIC_API_URL=""`).
- Manual: every header/footer href resolves (page loads or anchor exists);
  mobile menu opens and lists identical items; `/sitemap.xml` + `/robots.txt`
  render canonical URLs only.
