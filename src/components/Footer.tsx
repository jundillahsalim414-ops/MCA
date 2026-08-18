import React from 'react';

import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer>
      <div className="bg-primary border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo + Brand */}
            <div className="flex items-center gap-3">
              <AppLogo size={32} />
              <span className="font-sans font-800 text-sm tracking-tight text-primary-foreground hidden sm:block">
                GRAVIRA x MCA
              </span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-[13px] font-600 text-white/55">
              <a href="/#profil" className="hover:text-accent transition-colors">Profil</a>
              <a href="/#layanan" className="hover:text-accent transition-colors">Layanan</a>
              <a href="/#portofolio" className="hover:text-accent transition-colors">Portofolio</a>
              <a href="/karier" className="hover:text-accent transition-colors">Karier</a>
              <a href="/#kontak" className="hover:text-accent transition-colors">Kontak</a>
            </div>

            {/* Copyright */}
            <p className="text-[12px] font-500 text-white/40 text-center md:text-right">
               © 2026 GRAVIRA & PT Mitra Cahaya Abadi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}