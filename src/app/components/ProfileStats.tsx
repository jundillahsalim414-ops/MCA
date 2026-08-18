'use client';

import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 98, suffix: '%', label: 'Kepuasan Klien', description: 'Rating tertinggi dari seluruh instansi mitra' },
  { value: 1500, suffix: '+', label: 'Proyek Selesai', description: 'Pengadaan atribut dari Sabang sampai Merauke' },
  { value: 98, suffix: '%', label: 'Tepat Waktu', description: 'Pengiriman sesuai jadwal yang disepakati' },
];

function StatCounter({ value, suffix, label, description }: (typeof stats)[0]) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-3 px-6 py-10 md:px-8 md:py-12">
      <div className="stat-number">
        {count}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-base font-800 text-slate-900 uppercase tracking-[0.15em]">{label}</p>
      <p className="text-sm text-slate-600 font-400 leading-relaxed max-w-[200px]">{description}</p>
    </div>
  );
}

export default function ProfileStats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.fade-up').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 120);
          });
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-20 items-start">
          {/* Left: About */}
          <div className="md:col-span-1 lg:col-span-6 space-y-8 fade-up opacity-100">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="gold-line" />
                <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
                  Tentang Kami
                </p>
              </div>
              <h2 className="section-title text-foreground">
                PRESISI.<br />
                <span className="gold-text">INTEGRITAS.</span><br />
                KUALITAS.
              </h2>
            </div>

            <p className="text-base md:text-lg text-slate-600 font-400 leading-relaxed">
               GRAVIRA & PT Mitra Cahaya Abadi (GRAVIRA & MCA) adalah manufaktur terkemuka yang
              berdedikasi dalam pembuatan atribut kedinasan, medali, dan
              perlengkapan instansi pemerintah. Dengan pengalaman bertahun-tahun,
              kami memadukan{' '}
              <span className="text-slate-900 font-600">
                teknologi presisi dan keahlian tangan (craftsmanship)
              </span>{' '}
              untuk menghasilkan produk berkualitas tinggi yang merepresentasikan
              kewibawaan dan integritas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-secondary transition-all duration-200 shadow-lg"
              >
                Mulai Konsultasi
              </a>
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 border-2 border-border text-foreground px-7 py-3.5 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:border-accent hover:text-accent transition-all duration-200"
              >
                Lihat Layanan
              </a>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="md:col-span-1 lg:col-span-6 fade-up opacity-100">
            <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-y-0 md:divide-x gap-0">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} {...stat} />
                ))}
              </div>
              {/* Bottom accent bar */}
              <div className="h-1 bg-gradient-to-r from-accent/30 via-accent to-accent/30" />
            </div>

            {/* Certification badges */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {['ISO 9001:2015', 'LKPP Terdaftar', 'SNI Certified'].map((cert) => (
                <div
                  key={cert}
                  className="bg-card border border-border rounded-xl p-3 text-center hover:border-accent/50 transition-colors"
                >
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <p className="text-[10px] font-700 text-slate-700 uppercase tracking-wide leading-tight">
                    {cert}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}