import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ClientMarquee from '@/app/components/ClientMarquee';
import ProfileStats from '@/app/components/ProfileStats';
import CaraKerja from '@/app/components/CaraKerja';
import LayananKami from '@/app/components/LayananKami';
import Portfolio from '@/app/components/Portfolio';
import KontakSection from '@/app/components/KontakSection';
import WhatsAppButton from '@/app/components/WhatsAppButton';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ClientMarquee />
        <ProfileStats />
        <CaraKerja />
        <LayananKami />
        <Portfolio />
        <KontakSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}