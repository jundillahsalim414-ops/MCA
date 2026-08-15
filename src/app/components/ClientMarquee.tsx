import React from 'react';

const clients = [
  { name: 'TNI', subtitle: 'Tentara Nasional Indonesia' },
  { name: 'POLRI', subtitle: 'Kepolisian Republik Indonesia' },
  { name: 'Kemenkumham', subtitle: 'Kementerian Hukum & HAM' },
  { name: 'Kemenhub', subtitle: 'Kementerian Perhubungan' },
  { name: 'Kejaksaan RI', subtitle: 'Kejaksaan Agung RI' },
  { name: 'BNN', subtitle: 'Badan Narkotika Nasional' },
  { name: 'KPK', subtitle: 'Komisi Pemberantasan Korupsi' },
];

function ClientLogo({ name, subtitle }: { name: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-4 px-10 border-r border-border last:border-r-0">
      <div className="w-10 h-10 rounded-full bg-primary/8 border border-border flex items-center justify-center flex-shrink-0">
        <span className="text-[8px] font-900 text-primary/50 uppercase tracking-wide text-center leading-tight">
          {name.slice(0, 3)}
        </span>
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
              <ClientLogo key={`${client.name}-${i}`} name={client.name} subtitle={client.subtitle} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}