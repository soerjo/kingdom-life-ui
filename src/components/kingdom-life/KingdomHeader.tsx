'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { PRIMARY_NAV } from './navigation';

export function KingdomHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link className="flex items-center gap-3 group" href="/">
          <Image
            alt="GKKD-C Church Logo"
            className="w-8 h-8 object-contain rounded-lg"
            height={32}
            src="/images/logo.png"
            width={32}
          />
          <div className="flex flex-col">
            <span className="text-white font-extrabold text-base md:text-lg tracking-tight uppercase leading-none">
              GKKD-C
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/50 font-medium mt-0.5">
              Satelit Ciledug
            </span>
          </div>
        </Link>

        {/* Navigation Links (desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 py-2">
          {PRIMARY_NAV.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                className={`text-[12px] uppercase font-bold tracking-wider transition-colors whitespace-nowrap ${
                  isActive ? 'text-amber-400 font-extrabold' : 'text-white/70 hover:text-white'
                }`}
                href={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined text-[24px]">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile navigation panel — same PRIMARY_NAV source as desktop */}
      {menuOpen ? (
        <nav className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-lg px-6 py-4 flex flex-col gap-4">
          {PRIMARY_NAV.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                className={`text-[13px] uppercase font-bold tracking-wider transition-colors ${
                  isActive ? 'text-amber-400 font-extrabold' : 'text-white/70 hover:text-white'
                }`}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
