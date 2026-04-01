import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-[#f0f9f3] py-12 mt-auto">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <Link href="/" className="text-xl font-bold tracking-tight text-[var(--color-primary)]">
            Emerald Roast
          </Link>
          <p className="text-xs text-[var(--color-on-surface)]/70 uppercase tracking-widest">
            © 2024 EMERALD ROAST. BOTANICAL PRECISION IN EVERY CUP.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/privacy" className="text-xs font-medium text-[var(--color-on-surface)]/60 hover:text-[var(--color-primary)] transition-colors">
            PRIVACY POLICY
          </Link>
          <Link href="/terms" className="text-xs font-medium text-[var(--color-on-surface)]/60 hover:text-[var(--color-primary)] transition-colors">
            TERMS OF SERVICE
          </Link>
          <Link href="/cookies" className="text-xs font-medium text-[var(--color-on-surface)]/60 hover:text-[var(--color-primary)] transition-colors">
            COOKIE SETTINGS
          </Link>
          <Link href="/#kontak" className="text-xs font-medium text-[var(--color-on-surface)]/60 hover:text-[var(--color-primary)] transition-colors">
            CONTACT US
          </Link>
        </div>
      </div>
    </footer>
  );
}
