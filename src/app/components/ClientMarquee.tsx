import React from 'react';

const clients = [
  { name: 'TNI', subtitle: 'Tentara Nasional Indonesia', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Insignia_of_the_Indonesian_Army.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original' },
  { name: 'POLRI', subtitle: 'Kepolisian Republik Indonesia', imageUrl: 'https://www.shutterstock.com/shutterstock/photos/1039739755/display_1500/stock-vector-indonesian-national-police-kepolisian-negara-republik-indonesia-1039739755.jpg' },
  { name: 'Kemenkumham', subtitle: 'Kementerian Hukum & HAM', imageUrl: 'https://berandapemasyarakatanntb.news.blog/wp-content/uploads/2011/07/993e3-logobaru.jpg?w=640' },
  { name: 'Kemenhub', subtitle: 'Kementerian Perhubungan', imageUrl: 'https://icpa-banyuwangi.ac.id/logo_image/Lambang_Kementerian_Perhubungan.webp' },
  { name: 'Kejaksaan RI', subtitle: 'Kejaksaan Agung RI', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Insignia_of_the_Attorney_Office_of_the_Republic_of_Indonesia.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original' },
  { name: 'BNN', subtitle: 'Badan Narkotika Nasional', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Lambang_Badan_Narkotika_Nasional.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original' },
  { name: 'KPK', subtitle: 'Komisi Pemberantasan Korupsi', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/48/KPK_Logo.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original' },
];

function ClientLogo({ name, subtitle, imageUrl }: { name: string; subtitle: string; imageUrl?: string }) {
  return (
    <div className="flex items-center gap-4 px-10 border-r border-border last:border-r-0">
      <div className="w-10 h-10 rounded-full bg-primary/8 border border-border flex items-center justify-center flex-shrink-0">
        {imageUrl && imageUrl.trim() !== '' ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-contain p-0.5 rounded-full" />
        ) : (
          <span className="text-[8px] font-900 text-primary/50 uppercase tracking-wide text-center leading-tight">
            {name.slice(0, 3)}
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-800 text-foreground/70 uppercase tracking-[0.15em] whitespace-nowrap">
          {name}
        </p>
        <p className="text-[10px] font-500 text-muted-foreground whitespace-nowrap">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export default function ClientMarquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="bg-card border-y border-border py-5 overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-6 border-r border-border mr-2">
          <p className="text-[9px] font-900 uppercase tracking-[0.45em] text-muted-foreground whitespace-nowrap">
            Dipercaya Oleh
          </p>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="marquee-track">
            {doubled.map((client, i) => (
              <ClientLogo key={`${client.name}-${i}`} name={client.name} subtitle={client.subtitle} imageUrl={client.imageUrl} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}