# Kingdom Life Site

## Purpose
Define the existing behavior of the Kingdom Life Church (GKKD-C Satelit Ciledug) public profile website: a parallax, animation-rich public site presenting the church, its worship schedule, community groups, devotionals, and events. Template-substrate routes shipped in the same codebase (`(auth)/`, `(dashboard)/`, `dashboard-v2`, `(marketing)/examples/*`, template `features/{finance,products,examples}`) are **not** part of this product surface and are intentionally excluded; their removal is a separate future change.

## Requirements

### Requirement: Public church profile and navigation
The site SHALL present the church publicly with header navigation to its main sections, using one shared navigation definition for header and footer, in English labels.

#### Scenario: Visitor navigates main sections
- **WHEN** a visitor (desktop or mobile) opens the `PRIMARY_NAV` menu
- **THEN** the site offers Home (`/`), About Us (`/about`), Community (`/komunitas`), Devotion (`/renungan`), Events (`/events`), Worship Schedule (`/schedule`), and Prayer & Counseling (`/#prayer-support`)
- **AND** the footer navigation mirrors the same items from the same source

#### Scenario: Visitor opens a content page
- **WHEN** a visitor opens `/events`, `/renungan`, `/komunitas`, `/profil`, `/about`, or `/schedule`
- **THEN** the corresponding Kingdom Life page content is rendered for that section, with the Kingdom header/footer present

#### Scenario: Mobile navigation
- **WHEN** a visitor on a small viewport opens the header menu toggle
- **THEN** the same primary items are listed and each navigates to its target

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

### Requirement: About page as its own Kingdom page
`/about` SHALL be a first-class Kingdom Life page (not a generic template block), telling the church's story and linking onward to the full profile.

#### Scenario: About page renders Kingdom content
- **WHEN** a visitor opens `/about`
- **THEN** Kingdom-branded about content (story/vision) renders with the Kingdom header/footer
- **AND** a link to `/profil` is offered for the full church profile

### Requirement: Worship schedule page as its own Kingdom page
`/schedule` SHALL be a first-class Kingdom Life page presenting the worship sessions, consistent with the home Jadwal Ibadah section.

#### Scenario: Schedule page renders sessions
- **WHEN** a visitor opens `/schedule`
- **THEN** the worship sessions (e.g. Ibadah Umum, Ibadah Sekolah Minggu, Ibadah Way-EX) are presented with the Kingdom header/footer
- **AND** no session times/content appear that contradict the home schedule section

### Requirement: Sitemap and robots for canonical pages
The site SHALL expose a sitemap and robots file covering only the canonical product pages.

#### Scenario: Sitemap lists canonical pages
- **WHEN** a crawler fetches `/sitemap.xml`
- **THEN** it lists the home and main section pages (about, profil, komunitas, renungan, events, schedule) and no template/demo routes

#### Scenario: Robots references the sitemap
- **WHEN** a crawler fetches `/robots.txt`
- **THEN** crawling is allowed and the sitemap URL is referenced
