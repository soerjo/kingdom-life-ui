'use client';

import React from 'react';
import Link from 'next/link';

import { useParallax } from '@/hooks/useParallax';

import { KingdomFooter } from './KingdomFooter';
import { KingdomHeader } from './KingdomHeader';

/**
 * Session content mirrors the home Jadwal Ibadah section verbatim
 * (StitchCleanParallax #jadwal-ibadah) — single factual source is home;
 * keep both in sync when times/details change.
 */
const sessions = [
  {
    badge: 'Ibadah Umum',
    badgeClass: 'bg-amber-400 text-black',
    mode: 'Onsite & Live Stream',
    modeClass: 'bg-purple-600 text-white',
    time: '10:00 - 12:00',
    subtitle: 'General & Family Celebration',
    location: 'Grand Ballroom Grand Indonesia, 8th Floor',
    description: 'Ibadah raya mingguan jemaat, persekutuan keluarga, pujian penyembahan, dan khotbah firman Tuhan.',
    chips: ['Live Broadcast', 'EN/ID'],
  },
  {
    badge: 'Ibadah Sekolah Minggu',
    badgeClass: 'bg-white/10 text-white/80',
    mode: 'Kids Service (Onsite)',
    modeClass: 'bg-emerald-500/20 text-emerald-300',
    time: '10:00 - 12:00',
    subtitle: 'Kingdom Kids Sanctuary',
    location: 'Kingdom Kids Sanctuary, 8th Floor',
    description:
      'Ibadah kreatif, pembelajaran firman yang interaktif, puji-pujian ceria, dan kelompok tumbuh untuk anak-anak (Batita - SD).',
    chips: ['Kelas Kids (Usia 1-12 Tahun)'],
  },
  {
    badge: 'Ibadah Way-Ex',
    badgeClass: 'bg-amber-400/20 text-amber-300',
    mode: 'Youth & Campus',
    modeClass: 'bg-purple-600 text-white',
    time: '13:00 - 15:00',
    subtitle: 'Teens, Youth & Campus Community',
    location: 'Youth Chapel - 9th Floor, Grand Indonesia',
    description:
      'Ibadah generasi muda dinamis (SMP, SMA, & Mahasiswa/Youth Adults) dengan worship berenergi tinggi, komunitas otentik, dan firman yang relevan.',
    chips: ['Youth Community & Tribe'],
  },
] as const;

export function StitchSchedulePage() {
  useParallax();

  return (
    <div className="w-full min-h-screen text-white font-sans antialiased overflow-x-hidden pt-20">
      <KingdomHeader />
      <main className="w-full bg-[#0d0f14] min-h-[calc(100vh-20rem)]">
        <section className="relative overflow-hidden py-24 px-6 lg:px-12">
          <div
            className="absolute -top-24 right-10 pointer-events-none opacity-[0.03] parallax-item"
            data-parallax-speed="-0.12"
          >
            <span className="block font-black text-[18vw] leading-none text-white uppercase select-none">SCHEDULE</span>
          </div>
          <div className="max-w-7xl mx-auto relative z-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between pb-2 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>Sunday Services &amp; Schedule</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">Jadwal Ibadah</h1>
                <p className="text-white/60 text-sm sm:text-base mt-2 max-w-xl font-light">
                  Bergabunglah bersama kami secara onsite di Central Sanctuary maupun melalui tayangan siaran langsung.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                  href="/#prayer-support"
                >
                  <span className="material-symbols-outlined text-[16px]">notifications</span>
                  <span>Info Pelayanan</span>
                </Link>
                <Link
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-widest hover:bg-purple-600 transition-all shadow-lg"
                  href="/#hero"
                >
                  <span className="material-symbols-outlined text-[16px]">live_tv</span>
                  <span>Nonton Live</span>
                </Link>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              {sessions.map((session) => (
                <div
                  key={session.badge}
                  className="py-7 px-6 md:px-8 rounded-2xl bg-white/[0.025] hover:bg-white/[0.05] transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-center group"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${session.badgeClass}`}
                      >
                        {session.badge}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${session.modeClass}`}
                      >
                        {session.mode}
                      </span>
                    </div>
                    <h2 className="text-3xl font-mono font-extrabold text-white group-hover:text-amber-300 transition-colors">
                      {session.time} <span className="text-base font-sans font-medium text-white/50">WIB</span>
                    </h2>
                    <span className="text-xs text-white/60 font-semibold uppercase tracking-wider block mt-1">
                      {session.subtitle}
                    </span>
                  </div>
                  <div className="md:col-span-5 space-y-1">
                    <p className="text-sm text-white/90 font-medium flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-amber-400">location_on</span>
                      <span>{session.location}</span>
                    </p>
                    <p className="text-xs text-white/50 leading-relaxed">{session.description}</p>
                  </div>
                  <div className="md:col-span-3 flex flex-wrap justify-start md:justify-end gap-2">
                    {session.chips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-white/80"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-white/40">
              Jadwal lengkap juga tersedia di halaman utama pada bagian Jadwal Ibadah.{' '}
              <Link className="text-amber-300 hover:text-amber-200 font-semibold" href="/#jadwal-ibadah">
                Lihat di halaman utama
              </Link>
            </p>
          </div>
        </section>
      </main>
      <KingdomFooter />
    </div>
  );
}
