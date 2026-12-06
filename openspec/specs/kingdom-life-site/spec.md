# Kingdom Life Site

## Purpose
Define the existing behavior of the Kingdom Life Church (GKKD-C Satelit Ciledug) public profile website: a parallax, animation-rich public site presenting the church, its worship schedule, community groups, devotionals, and events. Template-substrate routes shipped in the same codebase (`(auth)/`, `(dashboard)/`, `dashboard-v2`, `(marketing)/examples/*`, template `features/{finance,products,examples}`) are **not** part of this product surface and are intentionally excluded; their removal is a separate future change.

## Requirements

### Requirement: Public church profile and navigation
The site SHALL present the church publicly with header navigation to its main sections.

#### Scenario: Visitor navigates main sections
- **WHEN** a visitor opens the home page and uses the header navigation
- **THEN** the site offers Home, About Us (`/profil`), Community (`/komunitas`), Renungan (`/renungan`), Events (`/events`), Jadwal Ibadah (`/#jadwal-ibadah`), and Doa & Konseling (`/#prayer-support`)

#### Scenario: Visitor opens a content page
- **WHEN** a visitor opens `/events`, `/renungan`, `/komunitas`, or `/profil`
- **THEN** the corresponding Kingdom Life page content is rendered for that section

### Requirement: Parallax landing experience
The home page SHALL provide a parallax landing presentation for the church.

#### Scenario: Landing renders
- **WHEN** a visitor opens `/`
- **THEN** the parallax landing (StitchCleanParallax) renders with the GKKD-C Satelit Ciledug identity, headline messaging, and calls to engage with worship/community content

### Requirement: Dynamic share metadata for schedule and community deep links
The home page SHALL tailor its metadata to worship-schedule and community deep links.

#### Scenario: Schedule deep link metadata
- **WHEN** a visitor opens `/?sesi=<session>`
- **THEN** the page title/description reference that worship session's schedule ("Jadwal Ibadah <Session>")

#### Scenario: Community deep link metadata
- **WHEN** a visitor opens `/?komunitas=<group>`
- **THEN** the page title/description reference that Connect Group community

#### Scenario: Default metadata
- **WHEN** a visitor opens `/` without query parameters
- **THEN** the default church title/description and Open Graph/Twitter metadata are used

### Requirement: Animated presentation components
The site SHALL use animated presentation (React Bits) for key visual text and cards.

#### Scenario: Animated elements render
- **WHEN** a visitor views pages using React Bits components
- **THEN** animated text effects and spotlight cards (e.g. CountUp, ShinyText, SplitText, SpotlightCard) render as part of the page presentation

### Requirement: Bilingual infrastructure
The site SHALL be wired for Indonesian and English localization.

#### Scenario: Locale bundles available
- **WHEN** the app builds/runs with a supported locale
- **THEN** both `id` and `en` message bundles (next-intl) are available to localized rendering

### Requirement: Standalone production delivery
The site SHALL build and run as a standalone Next.js production deployment passing the repository CI gates.

#### Scenario: Production build and serve
- **WHEN** the app is built (`bun run build`) and run from its standalone output
- **THEN** the server serves the public site, and lint/typecheck/test/build gates pass
