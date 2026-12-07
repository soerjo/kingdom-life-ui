import type { Metadata } from 'next';

import { StitchSchedulePage } from '@/components/kingdom-life/StitchSchedulePage';

export const metadata: Metadata = {
  title: 'Worship Schedule | Kingdom Life Church',
  description:
    'Informasi jadwal ibadah hari Minggu onsite maupun online streaming di GKKD-C Satelit Ciledug — Ibadah Umum, Sekolah Minggu, dan Way-Ex.',
};

export default function SchedulePage() {
  return <StitchSchedulePage />;
}
