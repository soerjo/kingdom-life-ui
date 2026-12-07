export interface NavItem {
  href: string;
  label: string;
}

/**
 * Single source of truth for primary navigation (header + footer).
 * Labels are English (owner decision, 2026-12-07); paths are unchanged.
 * `/profil` stays reachable via footer resources/home story/about cross-link;
 * primary "About Us" points at the dedicated `/about` page.
 */
export const PRIMARY_NAV: readonly NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/komunitas', label: 'Community' },
  { href: '/renungan', label: 'Devotion' },
  { href: '/events', label: 'Events' },
  { href: '/schedule', label: 'Worship Schedule' },
  { href: '/#prayer-support', label: 'Prayer & Counseling' },
] as const;

/** Footer "Ministry & Prayer" resources (home anchors + full profile page). */
export const FOOTER_RESOURCES: readonly NavItem[] = [
  { href: '/profil', label: 'Our Story' },
  { href: '/#pemuridan', label: 'Discipleship Pathway' },
  { href: '/#prayer-support', label: 'Prayer & Counseling' },
] as const;
