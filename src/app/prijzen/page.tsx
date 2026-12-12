import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import { Reveal } from '@/components/Reveal';
import { addons, euro, plans, pricingTerms, PRICE_FROM, VAT_NOTE } from '@/lib/pricing';
import { site } from '@/lib/site';

const title = 'Prijzen: website laten maken vanaf €350 | Lorvex';
const description = `Heldere prijzen van Lorvex uit Alkmaar. Website van 4 pagina’s vanaf ${euro(PRICE_FROM)}, webshops, CRM en ERP op maat. Hosting, mail en onderhoud in één maandbedrag.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/prijzen' },
  openGraph: { title, description, url: `${site.url}/prijzen` }
};

const faq = [
  { q: 'Wat zit er in het maandbedrag?', a: 'Hosting, SSL, je .nl-domein, zakelijke mailboxen, dagelijkse back-ups, updates en een aantal uur wijzigingen per maand. Je hebt één aanspreekpunt en één factuur.' },
  { q: 'Hoe betaal ik?', a: 'De bouw betaal je eenmalig: de helft bij akkoord, de rest bij livegang. Het maandbedrag betaal je maandelijks per factuur of automatische incasso.' },
  { q: 'Kan ik opzeggen?', a: 'Na de eerste 12 maanden is het pakket maandelijks opzegbaar. Je domein en website zetten we dan kosteloos naar jou over.' },
  { q: 'Is de website van mij?', a: 'Ja. Na betaling van de bouw zijn de teksten, foto’s en het ontwerp van jou. Bij opzeggen krijg je alles mee.' },
  { q: 'Wat als ik iets wil dat niet in een pakket staat?', a: 'Dan krijg je vooraf een vaste prijs. Voor CRM, ERP en grotere platformen maken we altijd een offerte op maat na een kort gesprek.' }
];

export default function Prijzen() {
  return (
    <>
      <PageHero eyebrow="Prijzen" title="Heldere *prijzen*, alles geregeld." intro={`Eén keer betalen voor de bouw, daarna één vast maandbedrag voor hosting, mail en onderhoud. Een website van 4 pagina’s begint bij ${euro(PRICE_FROM)}. ${VAT_NOTE}`} />

      <section className="wrap -mt-10 pb-24">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <article id={p.slug} className={'card flex h-full flex-col rounded-[28px] p-7 ' + (p.highlight ? 'ring-2 ring-accent' : '')}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[22px] font-semibold tracking-tight">{p.name}</h2>
                  {p.highlight && <span className="rounded-full bg-accent px-3 py-1 text-[12px] font-semibold text-white">Meest gekozen</span>}
                </div>
                <p className="mt-2 text-[15px] text-muted">{p.for}</p>
                <div className="mt-6">
                  <p className="text-[34px] font-semibold tracking-tight">{p.setupFrom && <span className="text-[16px] font-medium text-muted">vanaf </span>}{euro(p.setup)}</p>
                  <p className="text-[14px] text-muted">eenmalig voor de bouw</p>
                  <p className="mt-3 text-[20px] font-semibold">{p.monthlyFrom && <span className="text-[14px] font-medium text-muted">vanaf </span>}{euro(p.monthly)} <span className="text-[14px] font-medium text-muted">per maand</span></p>
                </div>
                <h3 className="mt-6 text-[13px] font-semibold uppercase tracking-wide text-muted">Wat je krijgt</h3>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {p.build.map((b) => <li key={b} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-accent" />{b}</li>)}
                </ul>
                <h3 className="mt-6 text-[13px] font-semibold uppercase tracking-wide text-muted">Elke maand inbegrepen</h3>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {p.care.map((c) => <li key={c} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-accent" />{c}</li>)}
                </ul>
                <div className="mt-auto pt-8">
                  <Link href={`/contact?pakket=${p.slug}`} className={p.highlight ? 'btn-primary w-full justify-center' : 'btn w-full justify-center border border-line bg-white'}>Kies {p.name}</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-[28px] font-semibold tracking-tight">Uitbreidingen</h2>
            <ul className="mt-5 divide-y divide-line rounded-[24px] border border-line bg-white">
              {addons.map((a) => (
                <li key={a.name} className="flex items-center justify-between gap-4 px-6 py-4 text-[15px]"><span>{a.name}</span><b className="whitespace-nowrap">{a.price}</b></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[28px] font-semibold tracking-tight">Zo werkt betalen</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {pricingTerms.map((t) => <li key={t} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-accent" />{t}</li>)}
            </ul>
            <p className="mt-5 text-[14px] text-muted">{VAT_NOTE}</p>
          </Reveal>
        </div>

        <div className="mt-20">
          <h2 className="text-[28px] font-semibold tracking-tight">Vragen over prijzen</h2>
          <div className="mt-6"><Faq items={faq} /></div>
        </div>
      </section>

      <CtaBand title="Twijfel je welk pakket past?" text="App kort wat je zoekt. Je krijgt advies en een gratis voorbeeldontwerp voordat je iets beslist." />
    </>
  );
}
