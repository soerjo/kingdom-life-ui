# Kingdom Life Site — delta

## MODIFIED Requirements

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

## ADDED Requirements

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
