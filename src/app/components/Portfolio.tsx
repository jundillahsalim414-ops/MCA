'use client';

import React, { useEffect, useRef } from 'react';

const portfolioItems = [
{
  id: 1,
  title: 'Pengadaan Atribut TNI',
  category: 'Tanda Pangkat',
  year: '2024',
  image: "https://down-id.img.susercontent.com/file/id-11134207-7r98t-loas49pofx3j2a",
  imageAlt: 'Military rank insignia set displayed on dark surface, polished gold metal, dramatic low-key lighting'
},
{
  id: 2,
  title: 'Lencana Kewenangan POLRI',
  category: 'Lencana & Medali',
  year: '2024',
  image: "https://down-id.img.susercontent.com/file/id-11134201-7qul2-lixs8rhf2sx970",
  imageAlt: 'Police badge collection arranged on dark velvet, silver and gold metal finish, professional product photography, deep shadows'
},
{
  id: 3,
  title: 'Medali Kehormatan Kemenkumham',
  category: 'Medali',
  year: '2023',
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJvUQH70kTKDimnsVKcoUxYerCb3haJw6d4Q&s",
  imageAlt: 'Honor medals with ribbons on dark background, gold plating, government insignia, dramatic studio lighting, deep shadows'
},
{
  id: 4,
  title: 'Atribut Custom Kementerian',
  category: 'Aksesoris',
  year: '2023',
  image: "https://down-id.img.susercontent.com/file/id-11134207-8224v-mia1w2ilcvlzda",
  imageAlt: 'Custom ministry uniform accessories on dark table, embroidered patches and metal insignia, dim atmospheric lighting'
},
{
  id: 5,
  title: 'Tanda Pangkat PDU',
  category: 'Tanda Pangkat',
  year: '2024',
  image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/img/VqbcmM/2023/9/17/26fda1dc-384f-4d56-b08b-b2eef9e8cfa5.jpg~tplv-aphluv4xwc-resize-jpeg:700:0.jpg",
  imageAlt: 'Formal dress uniform rank insignia set, gold and silver metal, dark navy uniform fabric background, dramatic side lighting'
},
{
  id: 6,
  title: 'Aksesoris Seragam PNS',
  category: 'Aksesoris',
  year: '2023',
  image: "https://cf.shopee.co.id/file/id-11134207-7ra0r-mb554h92nt4433",
  imageAlt: 'Civil servant uniform accessories flat lay on dark background, name tags and belt buckles, professional product photography, dim lighting'
}];


export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.fade-up').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 100);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer?.observe(el);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="portofolio" ref={sectionRef} className="py-20 lg:py-28 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 space-y-4 fade-up opacity-100">
          <div className="flex items-center gap-4">
            <div className="gold-line" />
            <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
              Portofolio
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="section-title text-slate-900">
              PROYEK<br />
              <span className="gold-text">UNGGULAN</span>
            </h2>
            <p className="text-base text-slate-600 font-400 max-w-sm leading-relaxed">
              Rekam jejak pengadaan atribut untuk instansi terkemuka di seluruh
              Indonesia sejak 2008.
            </p>
          </div>
        </div>

        {/* Portfolio Grid — 6 cards, 3 columns desktop */}
        {/* Row 1: [col-1: Card1] [col-2: Card2] [col-3: Card3] */}
        {/* Row 2: [col-1: Card4] [col-2: Card5] [col-3: Card6] */}
        {/* Placed 6/6 ✓ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {portfolioItems?.map((item, index) =>
          <div
            key={item?.id}
            className="portfolio-card fade-up opacity-100 group relative rounded-2xl overflow-hidden bg-card border border-border cursor-pointer"
            style={{ transitionDelay: `${index * 80}ms` }}>
            
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                src={item?.image}
                alt={item?.imageAlt}
                className="portfolio-card-img w-full h-full object-cover"
                loading="lazy" />
              
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 bg-slate-900 text-white px-3 py-1 rounded-full text-[9px] font-800 uppercase tracking-widest">
                  {item?.category}
                </div>

                {/* Year badge */}
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-[9px] font-800 uppercase tracking-widest">
                  {item?.year}
                </div>

                {/* Hover: title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-base font-800 text-primary-foreground uppercase tracking-[0.08em] leading-tight">
                    {item?.title}
                  </h3>
                </div>
              </div>

              {/* Card bottom */}
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-800 text-slate-900 uppercase tracking-[0.06em]">
                    {item?.title}
                  </h3>
                  <p className="text-[11px] font-500 text-slate-500 mt-0.5">
                    {item?.category} · {item?.year}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-muted-foreground group-hover:text-accent-foreground transition-colors" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center fade-up opacity-100">
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-secondary transition-all duration-200 shadow-lg">
            
            Diskusikan Proyek Anda
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>);

}