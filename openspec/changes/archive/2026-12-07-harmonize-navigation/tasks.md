# Tasks: Harmonize navigation

## 1. Single navigation source
- [X] 1.1 Create `src/components/kingdom-life/navigation.ts` (`PRIMARY_NAV` English labels + `FOOTER_RESOURCES`)
- [X] 1.2 Refactored `KingdomHeader.tsx` to consume it; mobile hamburger toggle + panel added (desktop row preserved)
- [X] 1.3 Refactored `KingdomFooter.tsx` (NAVIGATION mirrors PRIMARY_NAV; MINISTRY & PRAYER from FOOTER_RESOURCES + WA link kept; headings English)

## 2. Own About page
- [X] 2.1 Built `StitchAboutPage` from home/profil content verbatim (hero + DNA Kerajaan + story paragraph corrected to exact home text); explore cards to /profil /komunitas /events /schedule
- [X] 2.2 Rewrote `about/page.tsx` (metadata + StitchAboutPage); template stats/milestones removed

## 3. Own Schedule page
- [X] 3.1 Built `StitchSchedulePage` with the 3 home sessions verbatim (names/times/locations/descriptions); header comment notes home as factual source
- [X] 3.2 Rewrote `schedule/page.tsx` (metadata + StitchSchedulePage)

## 4. Discoverability
- [X] 4.1 Added `src/app/sitemap.ts` (7 canonical URLs)
- [X] 4.2 Added `src/app/robots.ts`

## 5. Verify
- [X] 5.1 Validate valid; lint 0 errors/12 warnings (unchanged baseline, no new warnings); tsc clean; test 4 files/21 passed; build success 36 routes (+robots/sitemap static)
- [X] 5.2 Runtime check on built server (:3105): `/ /about /schedule /profil /komunitas /renungan /events /sitemap.xml /robots.txt` all 200; sitemap = 7 canonical URLs; robots references sitemap; home header shows English labels (About Us/Devotion/Worship Schedule/Prayer & Counseling)

## 6. Archive & PR (on approval)
- [X] 6.1 Archived as `2026-12-07-harmonize-navigation` (+3 added, ~1 modified on kingdom-life-site; validate --specs 2 passed)
- [X] 6.2 Committed + pushed on `feat/harmonize-navigation`; PR with gate evidence opened (merge on approval)
