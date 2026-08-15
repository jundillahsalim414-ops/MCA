import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Karier from '@/app/components/Karier';
import WhatsAppButton from '@/app/components/WhatsAppButton';

export default function KarierPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Karier />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
