import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  return (
    <section
      id="profil"
      className="relative min-h-screen bg-primary overflow-hidden flex flex-col justify-end pt-20">
      
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8965A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      
      {/* Decorative gold accent lines */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-accent/30 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent hidden lg:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-16 pt-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left: Typography */}
          <div className="lg:col-span-7 space-y-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-4">
              <div className="gold-line" />
              <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
                PT Mitra Cahaya Abadi · Est. 2008
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="hero-headline text-primary-foreground text-balance">
              MITRA{' '}
              <span className="gold-text">PERCETAKAN</span>
              <br />
              ATRIBUT{' '}
              <span className="relative inline-block">
                DINAS
                <span
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-accent"
                  style={{ bottom: '4px' }} />
                
              </span>
              <br />
              TERPERCAYA
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/75 font-400 leading-relaxed max-w-xl">
              Menghadirkan detail presisi dan kualitas material terbaik untuk
              setiap lencana, tanda pangkat, dan atribut kedinasan.{' '}
              <span className="text-white font-600">
                Kepercayaan instansi adalah prioritas kami.
              </span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#portofolio"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-accent/90 transition-all duration-200 shadow-xl shadow-accent/25">
                
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 21V9" />
                </svg>
                Lihat Katalog Produk
              </a>
              <a
                href="#profil"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:border-accent hover:text-accent transition-all duration-200">
                
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Unduh Profil Perusahaan
              </a>
            </div>
          </div>

          {/* Right: Photo Composition */}
          <div className="lg:col-span-5 relative hidden lg:block">
            {/* Main photo */}
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-primary-foreground/10 shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1ab9c74a2-1784112739277.png"
                alt="Military uniform and insignia displayed on dark background, dramatic studio lighting, deep shadows, authoritative atmosphere"
                width={600}
                height={700}
                priority
                className="w-full h-[520px] object-cover" />
              
              {/* Scrim for overlay text */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-10 bg-card rounded-2xl p-5 shadow-2xl border border-border z-20 min-w-[180px]">
              <p className="text-[9px] font-800 uppercase tracking-[0.4em] text-muted-foreground mb-1">
                Proyek Selesai
              </p>
              <p className="text-3xl font-900 text-primary tracking-tighter leading-none">
                1500<span className="text-accent">+</span>
              </p>
              <p className="text-[10px] font-600 text-muted-foreground mt-1 uppercase tracking-widest">
                Instansi Terlayani
              </p>
            </div>

            {/* Floating badge card */}
            <div className="absolute -top-4 -right-4 bg-accent rounded-2xl p-4 shadow-2xl z-20">
              <p className="text-[9px] font-800 uppercase tracking-[0.3em] text-accent-foreground/70 mb-0.5">
                Kepuasan Klien
              </p>
              <p className="text-2xl font-900 text-accent-foreground tracking-tighter leading-none">
                98%
              </p>
            </div>

            {/* Decorative ring */}
            <div className="absolute -bottom-12 -right-12 w-64 h-64 border-2 border-accent/15 rounded-full z-0" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-accent/10 rounded-full z-0" />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="flex items-center gap-4 mt-16 lg:mt-20">
          <div className="flex gap-2">
            {[0, 1, 2]?.map((i) =>
            <div
              key={i}
              className={`rounded-full ${i === 0 ? 'w-8 h-1.5 bg-accent' : 'w-1.5 h-1.5 bg-primary-foreground/20'}`} />

            )}
          </div>
          <p className="text-[10px] font-700 uppercase tracking-[0.4em] text-white/40">
            Scroll untuk eksplorasi
          </p>
        </div>
      </div>
    </section>);

}