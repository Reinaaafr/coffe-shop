'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '/menu' },
    { name: 'Tentang Kami', href: '/tentang-kami' },
    { name: 'Lokasi', href: '/lokasi' },
    { name: 'Masukan', href: '/masukan' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-[var(--color-surface)]/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.04)] py-6'
          : 'bg-transparent py-10'
        }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="text-3xl md:text-4xl font-extrabold tracking-tighter text-[var(--color-primary)] transition-transform duration-300 hover:scale-[1.02]">
          Emerald Roast
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-lg transition-all duration-300 hover:-translate-y-0.5 ${isActive
                    ? 'text-[var(--color-primary)] font-semibold'
                    : 'text-[var(--color-on-surface)] font-medium opacity-70 hover:opacity-100 hover:text-[var(--color-primary)]'
                  }`}
              >
                {link.name}
                {/* Active Indicator */}
                {isActive && (
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* MOBILE MENU TOGGLE (Optional, if you want to keep the space empty or add something else later) */}
        <div className="md:hidden">
          {/* Add dynamic mobile menu here if needed */}
        </div>
      </div>
    </header>
  );
}
