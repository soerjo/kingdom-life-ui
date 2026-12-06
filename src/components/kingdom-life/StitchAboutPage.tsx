'use client';

import React from 'react';
import Link from 'next/link';

import { useParallax } from '@/hooks/useParallax';

import { KingdomFooter } from './KingdomFooter';
import { KingdomHeader } from './KingdomHeader';

const exploreCards = [
  {
    href: '/profil',
    icon: 'auto_awesome',
    title: 'Our Story & Profile',
    description: 'Profil gereja, visi & misi, dan kisah perjalanan GKKD-C Satelit Ciledug sejak 2012.',
  },
  {
    href: '/komunitas',
    icon: 'groups',
    title: 'Community & Connect Groups',
    description: 'Temukan komunitas Connect Group untuk bertumbuh bersama dalam iman, doa, dan persahabatan sejati.',
  },
  {
    href: '/events',
    icon: 'event',
    title: 'Events & Conferences',
    description: 'Momen pertemuan dengan hadirat-Nya. Jadwal konferensi, worship night, dan retreat generasi.',
  },
  {
    href: '/schedule',
    icon: 'schedule',
    title: 'Worship Schedule',
    description:
      'Informasi jadwal ibadah hari Minggu onsite maupun online streaming — Ibadah Umum, Sekolah Minggu, dan Way-Ex.',
  },
] as const;

export function StitchAboutPage() {
  useParallax();

  return (
    <div className="w-full min-h-screen text-white font-sans antialiased overflow-x-hidden pt-20">
      <KingdomHeader />
      <main className="w-full bg-[#0a0710] min-h-[calc(100vh-20rem)]">
        {/* Hero */}
        <section className="relative w-full pb-24 md:pb-32 bg-[#0a0710] overflow-hidden border-b border-white/5 pt-16">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-10 right-0 w-[30rem] h-[30rem] rounded-full bg-amber-500/10 blur-[140px] pointer-events-none" />
          <div className="relative max-w-[1320px] mx-auto px-6 lg:px-12 z-10 flex flex-col gap-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                About Us — GKKD-C Satelit Ciledug
              </span>
              <span className="text-white/40 text-sm">•</span>
              <span className="text-white/60 text-sm font-medium">Sejak 2012</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              In the House of GOD,{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-purple-500 bg-clip-text text-transparent">
                We Flourish
              </span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
              Gereja lokal yang relevan dengan dampak global. Membangun generasi-generasi bintang yang berkenan kepada
              Allah dan dihormati manusia.
            </p>
          </div>
        </section>

        {/* Story / identity — sourced verbatim from the church profile page */}
        <section className="bg-[#0d0f14] py-20 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Keluarga Apostolik di Tengah Kota</h2>
              <p className="text-white/70 leading-relaxed font-light">
                Sebuah keluarga apostolik yang dibangun di atas kasih karunia Kristus, dipenuhi Roh Kudus, dan diutus
                menyatakan kemuliaan Allah di setiap bidang kehidupan masyarakat perkotaan.
              </p>
              <p className="text-white/70 leading-relaxed font-light">
                Gereja bukan hanya sekadar gedung atau acara di hari Minggu, melainkan keluarga rohani yang saling
                mengasihi, mendoakan, dan menopang di setiap musim kehidupan melalui Connect Groups (Date Community).
              </p>
              <Link
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                href="/profil"
              >
                <span>Our Story &amp; Full Profile</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="p-6 rounded-lg bg-white/5 backdrop-blur-xl flex flex-col gap-3 shadow-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-amber-300">auto_awesome</span>
                  <span className="font-bold text-white">DNA Kerajaan</span>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">
                  Bukan sekadar perhimpunan mingguan, melainkan inkubator kemuridan bagi setiap generasi untuk berdiri
                  kokoh sebagai garam dan terang dunia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Explore cards */}
        <section className="bg-[#0a0710] py-20 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto space-y-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Explore Kingdom Life</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {exploreCards.map((card) => (
                <Link
                  key={card.href}
                  className="group p-8 rounded-2xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/10 transition-all flex flex-col gap-4"
                  href={card.href}
                >
                  <span className="material-symbols-outlined text-amber-300 text-[28px]">{card.icon}</span>
                  <span className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {card.title}
                  </span>
                  <span className="text-sm text-white/50 leading-relaxed">{card.description}</span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                    <span>Open</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <KingdomFooter />
    </div>
  );
}
