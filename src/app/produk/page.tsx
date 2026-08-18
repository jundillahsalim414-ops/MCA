'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/app/components/WhatsAppButton';

interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  category: string;
}

const products: Product[] = [
{
  id: 1,
  title: 'Tanda Pangkat & Jabatan',
  description: 'Pembuatan tanda pangkat komando dan staf dengan material logam premium yang tahan lama dan presisi tinggi. Tersedia untuk semua korps dan kesatuan.',
  image: "https://perlengkapantnipolri.wordpress.com/wp-content/uploads/2019/01/aneka_produk_tanda_pangkat_polisi_perlengkapan_tni_polri_dan_kedinasan_murah_grosir_refreshop_.jpg",
  imageAlt: 'Close-up of military rank insignia on dark uniform fabric, gold metal badge, studio lighting, dramatic shadows',
  features: ['Material logam premium', 'Presisi CNC', 'Finishing anti-karat'],
  category: 'Atribut Militer'
},
{
  id: 2,
  title: 'Lencana & Medali',
  description: 'Desain dan cetak lencana kewenangan serta medali penghargaan eksklusif dengan finishing emas, perak, dan perunggu untuk berbagai instansi.',
  image: 'https://down-id.img.susercontent.com/file/id-11134201-7qul2-lixs8rhf2sx970',
  imageAlt: 'Gold and silver military medals arranged on dark velvet background, polished metal surface, dramatic studio lighting',
  features: ['Finishing emas/perak/perunggu', 'Custom desain', 'Kotak kemasan eksklusif'],
  category: 'Penghargaan'
},
{
  id: 3,
  title: 'Aksesoris Pakaian Dinas',
  description: 'Penyediaan kelengkapan seragam seperti sabuk, name tag, topi, dan atribut bordir dengan tingkat kerapian dan presisi maksimal.',
  image: 'https://down-id.img.susercontent.com/file/id-11134207-8224y-mgi0hddpqknj9a',
  imageAlt: 'Military uniform accessories laid flat on neutral background, name tags and belt hardware, clean professional product photography',
  features: ['Bordir presisi', 'Material durable', 'Standar regulasi TNI/POLRI'],
  category: 'Seragam'
},
{
  id: 4,
  title: 'Topi Dinas & Baret',
  description: 'Produksi topi dinas resmi dan baret militer dengan bahan berkualitas tinggi, jahitan presisi, dan lambang instansi yang tersemat dengan sempurna.',
  image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUS7obqLw1RQrmvobfdg0-4lvAzDldRibman-4xQU9z_r_T09fDpOpbfk1LShs4DheRvmgPpSVrkSqItnIJ6Umnnqb3Xm9FpWec9oB9pn5FmCkQFJYf1rn1hu4w8FlB-UBzDOqLhZ_TbAn/s672/Screenshot_2020-10-06+Kenali+Perbedaan+Warna+Baret+Dalam+Satuan+TNI.png",
  imageAlt: 'Military beret and service cap displayed on dark surface with gold insignia, professional product photography',
  features: ['Bahan premium', 'Jahitan presisi', 'Lambang custom'],
  category: 'Seragam'
},
{
  id: 5,
  title: 'Name Tag & ID Card',
  description: 'Pembuatan name tag logam dan ID card instansi dengan engraving laser presisi tinggi, tersedia dalam berbagai ukuran dan finishing eksklusif.',
  image: "https://id-test-11.slatic.net/p/e97024ad7585a866ef63f5fd79a20cb6.jpg",
  imageAlt: 'Professional metal name tags and ID cards on dark background with laser engraving, corporate identity accessories',
  features: ['Laser engraving', 'Berbagai ukuran', 'Klip premium'],
  category: 'Identitas'
},
{
  id: 6,
  title: 'Sabuk & Gesper Dinas',
  description: 'Sabuk dinas dan gesper logam dengan standar militer, tersedia dalam berbagai ukuran dan spesifikasi sesuai regulasi masing-masing instansi.',
  image: "https://www.pabrikmedaliwisuda.com/wp-content/uploads/2013/02/IMG_1022-FILEminimizer.jpg",
  imageAlt: 'Military service belt with metal buckle on dark background, polished brass hardware, professional product shot',
  features: ['Logam anti-karat', 'Standar militer', 'Custom ukuran'],
  category: 'Seragam'
},
{
  id: 7,
  title: 'Medali Olahraga & Event',
  description: 'Medali custom untuk kejuaraan olahraga, event korporat, dan penghargaan khusus. Tersedia dalam berbagai bentuk, ukuran, dan material pilihan.',
  image: "https://down-id.img.susercontent.com/file/id-11134207-7rbk9-ma22meigtl5q13",
  imageAlt: 'Collection of custom sports and event medals with colorful ribbons on white background, gold silver bronze finishes',
  features: ['Desain custom', 'Pita warna-warni', 'Produksi massal'],
  category: 'Penghargaan'
},
{
  id: 8,
  title: 'Plakat & Piala Penghargaan',
  description: 'Plakat dan piala penghargaan eksklusif untuk instansi pemerintah dan korporat, dengan material kayu premium, logam, dan kristal berkualitas tinggi.',
  image: "https://jualplakat.id/wp-content/uploads/2025/08/Banner-Plakat-Medali-Trophy-Custom-Jualplakat.id_.webp",
  imageAlt: 'Elegant award plaques and trophies displayed on dark surface, wood and metal combination, premium corporate awards',
  features: ['Material premium', 'Engraving custom', 'Kemasan eksklusif'],
  category: 'Penghargaan'
},
{
  id: 9,
  title: 'Bordir Lambang & Patch',
  description: 'Bordir lambang instansi, patch seragam, dan emblem korporat dengan teknik bordir komputer presisi tinggi untuk hasil yang tajam dan tahan lama.',
  image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/img/VqbcmM/2024/2/9/808d2291-c248-4ae5-9e08-0c667c1249f8.jpg~tplv-aphluv4xwc-resize-jpeg:700:0.jpg",
  imageAlt: 'Detailed embroidered military patches and emblems on dark fabric background, colorful thread work, close-up detail shot',
  features: ['Bordir komputer', 'Warna tahan lama', 'Berbagai ukuran'],
  category: 'Atribut Militer'
}];


const WA_BASE = 'https://wa.me/62816688981?text=Halo%20Admin%20GRAVIRA%20%26%20MCA%2C%20saya%20tertarik%20untuk%20berkonsultasi%20dan%20memesan%20produk%20';

function buildWaLink(productTitle: string): string {
  return `${WA_BASE}${encodeURIComponent(productTitle)}.%20Bisa%20minta%20informasi%20lebih%20lanjut%3F`;
}

export default function ProdukPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.fade-up').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 80);
          });
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Page Hero */}
        <section className="bg-primary py-20 lg:py-28 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-accent blur-3xl" />
          </div>
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="gold-line" />
              <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
                Katalog Produk
              </p>
            </div>
            <h1 className="section-title text-white mb-6">
              SEMUA<br />
              <span className="gold-text">PRODUK KAMI</span>
            </h1>
            <p className="text-white/65 text-base font-400 max-w-xl leading-relaxed mb-8">
               Temukan seluruh rangkaian produk atribut kedinasan, medali, dan perlengkapan instansi berkualitas premium dari GRAVIRA & PT Mitra Cahaya Abadi.
            </p>
            <Link
              href="/#layanan"
              className="inline-flex items-center gap-2 text-[11px] font-700 uppercase tracking-[0.3em] text-primary-foreground/50 hover:text-accent transition-colors duration-200">
              
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Kembali ke Beranda
            </Link>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-20 lg:py-28 bg-background" ref={sectionRef}>
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {products.map((product, index) =>
              <div
                key={product.id}
                className="fade-up group bg-card rounded-3xl overflow-hidden border border-border card-hover flex flex-col"
                style={{ transitionDelay: `${index * 80}ms` }}>
                
                   {/* Image */}
                   <div
                     className="relative h-52 overflow-hidden flex-shrink-0 cursor-pointer"
                     onClick={() => setSelectedProduct(product)}
                   >
                     <img
                     src={product.image}
                     alt={product.imageAlt}
                     className="portfolio-card-img w-full h-full object-cover"
                     loading="lazy" />
                  
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-slate-900 text-white text-[10px] font-700 uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 space-y-4 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-800 text-slate-900 uppercase tracking-[0.06em] leading-tight">
                        {product.title}
                      </h3>
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent group-hover:text-accent-foreground transition-colors" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 font-400 leading-relaxed flex-1">
                      {product.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 pt-2 border-t border-border">
                      {product.features.map((feat) =>
                    <li key={feat} className="flex items-center gap-2.5 text-[12px] font-600 text-slate-700 uppercase tracking-wide">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          {feat}
                        </li>
                    )}
                    </ul>

                     {/* Lihat Detail Button */}
                     <button
                       onClick={() => setSelectedProduct(product)}
                       className="mt-2 w-full inline-flex items-center justify-center gap-2 border-2 border-border text-foreground px-6 py-3.5 rounded-full text-[11px] font-800 uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-all duration-200"
                     >
                       Lihat Detail
                     </button>

                     {/* WhatsApp Order Button */}
                    <a
                    href={buildWaLink(product.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2.5 bg-accent text-accent-foreground px-6 py-3.5 rounded-full text-[11px] font-800 uppercase tracking-[0.2em] hover:bg-accent/90 active:scale-95 transition-all duration-200 shadow-lg shadow-accent/20">
                    
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Pesan via WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom CTA */}
            <div className="mt-20 text-center">
              <div className="inline-flex flex-col items-center gap-6 bg-card border border-border rounded-3xl px-10 py-12 max-w-xl mx-auto">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-accent" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-800 text-slate-900 uppercase tracking-[0.06em]">Butuh Produk Khusus?</h3>
                  <p className="text-sm text-slate-600 font-400 leading-relaxed">
                    Konsultasikan kebutuhan atribut instansi Anda langsung dengan tim ahli kami.
                  </p>
                </div>
                <a
                   href="https://wa.me/62816688981?text=Halo%20Admin%20GRAVIRA%20%26%20MCA%2C%20saya%20ingin%20berkonsultasi%20mengenai%20kebutuhan%20produk%20atribut%20instansi%20kami.%20Bisa%20minta%20informasi%20lebih%20lanjut%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-accent text-accent-foreground px-8 py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/20">
                  
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Konsultasi Gratis
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative bg-card rounded-3xl border border-border shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-foreground transition-colors"
              aria-label="Close modal"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Modal Image */}
            <div className="bg-muted/30 flex items-center justify-center p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.imageAlt}
                className="max-h-[60vh] w-auto object-contain rounded-2xl"
              />
            </div>

            {/* Modal Content */}
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-slate-900 text-white text-[10px] font-700 uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                  {selectedProduct.category}
                </span>
              </div>
              <h3 className="text-2xl font-800 text-slate-900 uppercase tracking-[0.06em]">
                {selectedProduct.title}
              </h3>
              <p className="text-base text-slate-600 font-400 leading-relaxed">
                {selectedProduct.description}
              </p>
              <ul className="space-y-2 pt-2 border-t border-border">
                {selectedProduct.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-[12px] font-600 text-slate-700 uppercase tracking-wide">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>);

}