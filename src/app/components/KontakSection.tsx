import React from 'react';

export default function KontakSection() {
  return (
    <section id="kontak" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-4">
            <div className="gold-line" />
            <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
              Hubungi Kami
            </p>
          </div>
          <h2 className="section-title text-slate-900">
            SIAP<br />
            <span className="gold-text">BERKOLABORASI</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address */}
            <div className="bg-card rounded-2xl border border-border p-6 space-y-3 hover:border-accent/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <p className="text-[11px] font-800 uppercase tracking-[0.3em] text-muted-foreground">
                  Alamat
                </p>
              </div>
              <p className="text-sm font-500 text-slate-700 leading-relaxed pl-[52px]">
                Jl. Babakan H. Tamrin No.28, Padasuka, Kec. Cibeunying Kidul,
                Kota Bandung, Jawa Barat 40125
              </p>
            </div>

            {/* Email */}
            <div className="bg-card rounded-2xl border border-border p-6 space-y-3 hover:border-accent/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <p className="text-[11px] font-800 uppercase tracking-[0.3em] text-muted-foreground">
                  Email
                </p>
              </div>
              <a
                href="mailto:monogramcahayaabadi@gmail.com"
                className="text-sm font-600 text-slate-800 hover:text-accent transition-colors pl-[52px] block"
              >
                monogramcahayaabadi@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="bg-card rounded-2xl border border-border p-6 space-y-3 hover:border-accent/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                  </svg>
                </div>
                <p className="text-[11px] font-800 uppercase tracking-[0.3em] text-muted-foreground">
                  Telepon / WhatsApp
                </p>
              </div>
              <a
                href="tel:+628166889810"
                className="text-sm font-600 text-slate-800 hover:text-accent transition-colors pl-[52px] block"
              >
                +62 816-688-981
              </a>
            </div>

            {/* Business hours */}
            <div className="bg-accent/8 rounded-2xl border border-accent/20 p-6">
              <p className="text-[11px] font-800 uppercase tracking-[0.3em] text-accent mb-3">
                Jam Operasional
              </p>
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-600 text-slate-900">Senin – Jumat</span>
                  <span className="text-slate-600 font-500">08.00 – 17.00 WIB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-600 text-slate-900">Sabtu</span>
                  <span className="text-slate-600 font-500">08.00 – 13.00 WIB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-600 text-slate-900">Minggu</span>
                  <span className="text-slate-600 font-500">Tutup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-border shadow-sm h-full min-h-[400px] lg:min-h-[520px] bg-muted relative">
              {/* Google Maps iframe */}
              <iframe
                title="Lokasi GRAVIRA & MCA Bandung"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.648!2d107.6363!3d-6.9008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9adf177bf8d%3A0x437398556f9c4b93!2sPadasuka%2C%20Kec.%20Cibeunying%20Kidul%2C%20Kota%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1692000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full absolute inset-0"
              />

              {/* Map overlay CTA */}
              <div className="absolute bottom-5 left-5 right-5 bg-card/95 backdrop-blur-sm rounded-xl border border-border p-4 flex items-center justify-between gap-4 shadow-lg">
                <div>
                  <p className="text-xs font-800 text-slate-900 uppercase tracking-[0.1em]">
                    GRAVIRA & PT Mitra Cahaya Abadi
                  </p>
                  <p className="text-[11px] font-500 text-slate-600 mt-0.5">
                    Cibeunying Kidul, Bandung
                  </p>
                </div>
                <a
                  href="https://maps.app.goo.gl/FJtHzYS1ghaert5Y8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 bg-accent text-accent-foreground px-5 py-2.5 rounded-full text-[10px] font-800 uppercase tracking-[0.2em] hover:bg-accent/90 transition-all"
                >
                  Buka Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}