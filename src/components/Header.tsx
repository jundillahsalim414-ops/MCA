'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Profil', href: '/#profil' },
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Katalog', href: '/produk' },
  { label: 'Portofolio', href: '/#portofolio' },
  { label: 'Karier', href: '/karier' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(10,22,40,0.12)]'
            : 'bg-primary'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AppLogo size={38} />
            <span className={`font-sans font-900 text-base md:text-lg tracking-tight hidden sm:block transition-colors duration-300 ${scrolled ? 'text-slate-900' : 'text-primary-foreground'}`}>
              GRAVIRA x MCA
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks?.map((link) => (
              link?.href?.startsWith('/') ? (
                <Link
                  key={link?.label}
                  href={link?.href}
                  className={`text-[11px] font-700 uppercase tracking-[0.3em] hover:text-accent transition-colors duration-200 bg-transparent ${scrolled ? 'text-slate-900' : 'text-white/75'}`}
                >
                  {link?.label}
                </Link>
              ) : (
                <a
                  key={link?.label}
                  href={link?.href}
                  className={`text-[11px] font-700 uppercase tracking-[0.3em] hover:text-accent transition-colors duration-200 bg-transparent ${scrolled ? 'text-slate-900' : 'text-white/75'}`}
                >
                  {link?.label}
                </a>
              )
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="/#kontak"
            className="hidden lg:inline-flex items-center gap-2 bg-accent px-7 py-3 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/20"
          >
            <span className="text-accent-foreground bg-transparent">Konsultasi</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] rounded-full hover:bg-primary-foreground/10 transition-colors"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 origin-center ${scrolled ? 'bg-slate-900' : 'bg-primary-foreground'} ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-slate-900' : 'bg-primary-foreground'} ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 origin-center ${scrolled ? 'bg-slate-900' : 'bg-primary-foreground'} ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
            />
          </button>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-primary/95 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <nav className="relative z-10 flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks?.map((link, i) => (
            link?.href?.startsWith('/') ? (
              <Link
                key={link?.label}
                href={link?.href}
                onClick={handleNavClick}
                className="text-2xl font-900 uppercase tracking-[0.2em] text-white/75 hover:text-accent transition-colors duration-200 bg-transparent"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {link?.label}
              </Link>
            ) : (
              <a
                key={link?.label}
                href={link?.href}
                onClick={handleNavClick}
                className="text-2xl font-900 uppercase tracking-[0.2em] text-white/75 hover:text-accent transition-colors duration-200 bg-transparent"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {link?.label}
              </a>
            )
          ))}
          <a
            href="/#kontak"
            onClick={handleNavClick}
            className="mt-4 bg-accent px-10 py-4 rounded-full text-sm font-800 uppercase tracking-[0.25em] hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
          >
            <span className="text-accent-foreground bg-transparent">Konsultasi</span>
          </a>
        </nav>
      </div>
    </>
  );
}