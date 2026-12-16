import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { site, waLink, WA_VOORBEELD, CALL_LABEL, WA_LABEL } from '@/lib/site';
import { abs, breadcrumbLd, BUSINESS_ID, graph, pageMetadata } from '@/lib/seo';

const description = `Vraag een gratis voorbeeldontwerp aan bij Lorvex, webbureau in Alkmaar. Bel ${site.phone} of WhatsApp ${site.whatsappNumber}. Website vanaf €350.`;

export const metadata: Metadata = pageMetadata({ title: 'Contact en gratis voorbeeldontwerp', description, path: '/contact', ogTitle: 'Vraag je gratis voorbeeldontwerp aan', kicker: 'Contact' });

const steps = [
  { t: 'Je vertelt kort wat je zoekt', d: 'Via het formulier, WhatsApp of telefoon. Vier velden is genoeg.' },
  { t: 'Je krijgt een gratis voorbeeldontwerp', d: 'Zo zie je hoe je nieuwe site eruit kan zien voordat je iets betaalt.' },
  { t: 'Pas daarna beslis je', d: 'Ga je verder, dan betaal je de helft bij akkoord en de rest bij livegang.' }
];

export default function Contact() {
  const ld = graph(
    { '@type': 'ContactPage', '@id': `${abs('/contact')}#webpage`, url: abs('/contact'), name: 'Contact en gratis voorbeeldontwerp', description, inLanguage: 'nl-NL', about: { '@id': BUSINESS_ID } },
    breadcrumbLd([{ name: 'Contact', path: '/contact' }])
  );
  return (
    <>
      <PageHero eyebrow="Contact" title="Vraag je gratis *voorbeeldontwerp* aan." intro="Geen ticketsysteem en geen accountmanager: je spreekt mij, de bouwer, direct. Je ziet eerst een gratis voorbeeldontwerp. Een website begint bij €350, met hosting en onderhoud in één maandbedrag." />
      <section className="wrap grid gap-10 pb-[clamp(96px,12vw,170px)] lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <div className="grid content-start gap-4">
          <Reveal>
            <a href={waLink(WA_VOORBEELD)} className="card group flex items-center gap-5 p-6 transition-all hover:-translate-y-1 hover:border-[#16a34a]/40">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#16a34a] text-white"><MessageCircle size={24} /></span>
              <span><b className="block text-[19px] tabular-nums">{WA_LABEL}</b><span className="text-muted">Snelste manier, meestal binnen een uur antwoord</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <a href={site.phoneHref} className="card group flex items-center gap-5 p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent text-white"><Phone size={22} /></span>
              <span><b className="block text-[19px] tabular-nums">{CALL_LABEL}</b><span className="text-muted">Bel gerust, ook voor een korte vraag</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.12}>
            <a href={`mailto:${site.email}`} className="card group flex items-center gap-5 p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white"><Mail size={22} /></span>
              <span><b className="block text-[19px]">{site.email}</b><span className="text-muted">Mail kan natuurlijk ook</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="card flex items-center gap-5 p-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-white"><MapPin size={22} /></span>
              <span><b className="block text-[19px]">{site.city} en omgeving</b><span className="text-muted">{site.areas.slice(1).join(', ')}. <Link href="/werkgebied" className="underline decoration-ink/30 underline-offset-4 hover:text-ink">Werkgebied</Link></span></span>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-4">
              <h2 className="eyebrow">Zo werkt het</h2>
              <ol className="mt-5 grid gap-4">
                {steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-white font-mono text-[13px]">0{i + 1}</span>
                    <span><b className="block text-[16px]">{s.t}</b><span className="text-[15px] text-muted">{s.d}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
        <div id="voorbeeldontwerp" className="scroll-mt-28">
          <ContactForm />
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}
