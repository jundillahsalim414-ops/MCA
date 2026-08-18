'use client';

import React, { useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Konsultasi & Desain',
    description:
      'Tim ahli kami memastikan desain dan material sesuai standar regulasi instansi.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Proses Produksi',
    description:
      'Pencetakan menggunakan mesin mutakhir dan molding presisi tinggi.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M12 2v2M12 20v2M4.93 4.93l1.41 1.41M18.66 18.66l1.41 1.41M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Quality Control',
    description:
      'Inspeksi ketat untuk menjamin tidak ada cacat visual maupun struktural.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Pengiriman',
    description:
      'Pengemasan eksklusif dan pengiriman aman ke seluruh Indonesia.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <path d="M16 8h4l3 3v5h-7V8zM5.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
      </svg>
    ),
  },
];

export default function CaraKerja() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.fade-up').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 150);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer?.observe(el);
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <div className="mb-16 space-y-4 fade-up opacity-100">
          <div className="flex items-center gap-4">
            <div className="gold-line" />
            <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
              Cara Kerja Kami
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="section-title text-white">
              PROSES<br />
              <span className="gold-text">TERSTANDAR</span>
            </h2>
            <p className="text-base text-white/65 font-400 max-w-sm leading-relaxed">
              Setiap pesanan melalui alur kerja yang ketat untuk memastikan
              hasil terbaik sesuai spesifikasi instansi.
            </p>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/10 border border-primary-foreground/10 rounded-2xl overflow-hidden">
          {steps?.map((step, index) => (
            <div
              key={step?.number}
              className="fade-up opacity-100 bg-primary p-8 lg:p-10 space-y-6 hover:bg-secondary/50 transition-colors duration-300 group"
            >
              {/* Number */}
              <div className="flex items-start justify-between">
                <span className="text-6xl font-900 text-primary-foreground/8 leading-none tracking-tighter select-none">
                  {step?.number}
                </span>
                <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  {step?.icon}
                </div>
              </div>

              {/* Connector line (desktop) */}
              {index < steps?.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 w-px h-8 bg-accent/20" />
              )}

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-lg font-800 text-white uppercase tracking-[0.08em]">
                  {step?.title}
                </h3>
                <p className="text-sm text-white/65 font-400 leading-relaxed">
                  {step?.description}
                </p>
              </div>

              {/* Gold accent bottom bar */}
              <div className="h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}