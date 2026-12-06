import type { Metadata } from 'next';

import { StitchAboutPage } from '@/components/kingdom-life/StitchAboutPage';

export const metadata: Metadata = {
  title: 'About Us & Our Story | Kingdom Life Church',
  description:
    'Gereja lokal yang relevan dengan dampak global. Membangun generasi-generasi bintang yang berkenan kepada Allah dan dihormati manusia.',
};

export default function AboutPage() {
  return <StitchAboutPage />;
}
