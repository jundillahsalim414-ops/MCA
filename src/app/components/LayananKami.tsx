'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const services = [
{
  id: 1,
  title: 'Tanda Pangkat & Jabatan',
  description:
  'Pembuatan tanda pangkat komando dan staf dengan material logam premium yang tahan lama dan presisi tinggi.',
  image: "https://perlengkapantnipolri.wordpress.com/wp-content/uploads/2019/01/aneka_produk_tanda_pangkat_polisi_perlengkapan_tni_polri_dan_kedinasan_murah_grosir_refreshop_.jpg",
  imageAlt: 'Close-up of military rank insignia on dark uniform fabric, gold metal badge, studio lighting, dramatic shadows, authoritative',
  features: ['Material logam premium', 'Presisi CNC', 'Finishing anti-karat'],
  accent: '#C8965A'
},
{
  id: 2,
  title: 'Lencana & Medali',
  description:
  'Desain dan cetak lencana kewenangan serta medali penghargaan eksklusif dengan finishing emas, perak, dan perunggu.',
  image: "https://down-id.img.susercontent.com/file/id-11134201-7qul2-lixs8rhf2sx970",
  imageAlt: 'Gold and silver military medals arranged on dark velvet background, polished metal surface, dramatic studio lighting',
  features: ['Finishing emas/perak/perunggu', 'Custom desain', 'Kotak kemasan eksklusif'],
  accent: '#C8965A'
},
{
  id: 3,
  title: 'Aksesoris Pakaian Dinas',
  description:
  'Penyediaan kelengkapan seragam seperti sabuk, name tag, topi, dan atribut bordir dengan tingkat kerapian maksimal.',
  image: "https://down-id.img.susercontent.com/file/id-11134207-8224y-mgi0hddpqknj9a",
  imageAlt: 'Military uniform accessories laid flat on neutral background, name tags and belt hardware, clean professional product photography',
  features: ['Bordir presisi', 'Material durable', 'Standar regulasi TNI/POLRI'],
  accent: '#C8965A'
}];


export default function LayananKami() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.fade-up').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 120);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer?.observe(el);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="layanan" ref={sectionRef} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <div className="mb-16 space-y-4 fade-up opacity-100">
          <div className="flex items-center gap-4">
            <div className="gold-line" />
            <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
              Layanan Kami
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="section-title text-slate-900">
              SPESIALISASI<br />
              <span className="gold-text">PRODUK</span>
            </h2>
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 border-2 border-border text-foreground px-7 py-3.5 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:border-accent hover:text-accent transition-all duration-200 self-start lg:self-auto">
              
              Konsultasi Sekarang
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services?.map((service, index) =>
          <div
            key={service?.id}
            className="fade-up opacity-100 group bg-card rounded-3xl overflow-hidden border border-border card-hover"
            style={{ transitionDelay: `${index * 100}ms` }}>
            
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                src={service?.image}
                alt={service?.imageAlt}
                className="portfolio-card-img w-full h-full object-cover"
                loading="lazy" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-7 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-800 text-slate-900 uppercase tracking-[0.06em] leading-tight">
                    {service?.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent group-hover:text-accent-foreground transition-colors" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                <p className="text-sm text-slate-600 font-400 leading-relaxed">
                  {service?.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 pt-2 border-t border-border">
                  {service?.features?.map((feat) =>
                <li key={feat} className="flex items-center gap-2.5 text-[12px] font-600 text-slate-700 uppercase tracking-wide">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {feat}
                    </li>
                )}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* View All Catalog Button */}
        <div className="mt-12 flex justify-center fade-up opacity-100">
          <Link
            href="/produk"
            className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-10 py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.3em] hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/20 group"
          >
            Lihat Semua Katalog
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-200">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>);

}