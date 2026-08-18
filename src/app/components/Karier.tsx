'use client';

import React, { useState } from 'react';

const positions = [
  'Pilih Posisi',
  'Operator Mesin CNC',
  'Desainer Grafis',
  'Quality Control Inspector',
  'Staff Administrasi',
  'Sales & Marketing',
  'Supervisor Produksi',
];

export default function Karier() {
  const [fileName, setFileName] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="karier" className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="gold-line" />
                <p className="text-[11px] font-800 uppercase tracking-[0.45em] text-accent">
                  Bergabung Bersama Kami
                </p>
              </div>
              <h2 className="section-title text-primary-foreground">
                KARIER<br />
                <span className="gold-text">DI GRAVIRA & MCA</span>
              </h2>
            </div>

            <p className="text-base text-white/65 font-400 leading-relaxed">
              Kami mencari individu berdedikasi yang ingin berkontribusi dalam
              industri manufaktur atribut kedinasan nasional. Bergabunglah dengan
              tim profesional GRAVIRA & MCA.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                'Lingkungan kerja profesional & terstruktur',
                'Pelatihan teknis berkala',
                'Jenjang karier yang jelas',
                'BPJS Kesehatan & Ketenagakerjaan',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/75 font-500">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-secondary/50 rounded-3xl border border-primary-foreground/10 p-10 text-center space-y-6">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-800 text-white uppercase tracking-tight">
                  Lamaran Terkirim!
                </h3>
                <p className="text-base text-white/65 font-400 leading-relaxed">
                   Terima kasih atas ketertarikan Anda bergabung dengan GRAVIRA & MCA. Tim HR
                  kami akan menghubungi Anda dalam 3-5 hari kerja.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-accent text-accent-foreground px-8 py-3 rounded-full text-[11px] font-800 uppercase tracking-[0.25em] hover:bg-accent/90 transition-all"
                >
                  Kirim Lamaran Lain
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-secondary/30 rounded-3xl border border-primary-foreground/10 p-8 lg:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nama Lengkap */}
                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-[11px] font-700 uppercase tracking-[0.3em] text-white/60">
                      Nama Lengkap <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda"
                      className="form-input-style bg-primary/60 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-accent"
                    />
                  </div>

                  {/* Posisi */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-700 uppercase tracking-[0.3em] text-white/60">
                      Posisi <span className="text-accent">*</span>
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="form-input-style bg-primary/60 border-primary-foreground/15 text-primary-foreground focus:border-accent appearance-none"
                    >
                      {positions.map((pos) => (
                        <option
                          key={pos}
                          value={pos === 'Pilih Posisi' ? '' : pos}
                          disabled={pos === 'Pilih Posisi'}
                          className="bg-primary text-primary-foreground"
                        >
                          {pos}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* No. Telepon */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-700 uppercase tracking-[0.3em] text-white/60">
                      No. Telepon <span className="text-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+62 8xx-xxxx-xxxx"
                      className="form-input-style bg-primary/60 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-accent"
                    />
                  </div>

                  {/* Upload CV */}
                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-[11px] font-700 uppercase tracking-[0.3em] text-white/60">
                      Upload CV <span className="text-accent">*</span>
                    </label>
                    <label className="flex items-center gap-4 cursor-pointer group">
                      <div className="flex-1 form-input-style bg-primary/60 border-primary-foreground/15 text-primary-foreground/40 flex items-center gap-3 cursor-pointer group-hover:border-accent/50 transition-colors">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent flex-shrink-0" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                        </svg>
                        <span className="text-sm font-500 truncate">
                          {fileName || 'Pilih file CV (PDF/DOC, maks 5MB)'}
                        </span>
                      </div>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  {/* Motivasi */}
                  <div className="sm:col-span-2 space-y-2">
                    <label className="block text-[11px] font-700 uppercase tracking-[0.3em] text-white/60">
                      Motivasi Bergabung
                    </label>
                    <textarea
                      rows={4}
                       placeholder="Ceritakan motivasi Anda bergabung dengan GRAVIRA & MCA..."
                      className="form-input-style bg-primary/60 border-primary-foreground/15 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-accent resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground py-4 rounded-full text-[11px] font-800 uppercase tracking-[0.3em] hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/20"
                >
                  Kirim Lamaran
                </button>

                <p className="text-center text-[11px] font-500 text-white/40 uppercase tracking-wide">
                   Lamaran ini bersifat rahasia dan hanya diproses oleh tim HR GRAVIRA & MCA
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}