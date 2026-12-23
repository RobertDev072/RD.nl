import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import { Reveal } from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { bestelPrijs, addons, euro, plans, pricingTerms, PRICE_FROM, MONTHLY_FROM, VAT_NOTE } from '@/lib/pricing';
import { abs, breadcrumbLd, faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';
import { bestelOffers, planOffer } from '@/lib/schema';

const title = 'Prijzen: website laten maken vanaf €350';
const description = `Prijzen van Lorvex, webbureau in Alkmaar: website vanaf ${euro(PRICE_FROM)} + ${euro(MONTHLY_FROM)} p/m, webshop vanaf € 1.495, CRM en ERP op maat. Hosting en onderhoud inbegrepen.`;

export const metadata: Metadata = pageMetadata({ title, description, path: '/prijzen', ogTitle: 'Website vanaf €350, alles geregeld', kicker: 'Prijzen en pakketten' });

const faq = [
  { q: 'Wat kost een website laten maken in Alkmaar?', a: 'Bij Lorvex kost een website van 4 pagina’s €350 eenmalig, plus €25 per maand voor hosting, domein, mail en onderhoud. Een site tot 8 pagina’s met lokale SEO kost €750 en €49 per maand. Alle prijzen zijn exclusief btw.' },
  { q: 'Wat kost een webshop of bestelsysteem?', a: 'Een webshop tot 100 producten kost €1.495 eenmalig en €79 per maand exclusief btw. ' + bestelPrijs },
  { q: 'Wat kosten CRM en ERP op maat?', a: 'Een CRM op maat begint bij €2.950 eenmalig en vanaf €149 per maand. ERP en bedrijfssystemen beginnen bij €5.950 eenmalig en vanaf €249 per maand. Na een kort gesprek krijg je een vaste prijs.' },
  { q: 'Wat zit er in het maandbedrag van een websitepakket?', a: 'Hosting, SSL, je .nl-domein, zakelijke mailboxen, dagelijkse back-ups, updates en een aantal uur wijzigingen per maand. Je hebt één aanspreekpunt en één factuur.' },
  { q: 'Hoe betaal ik een websitepakket?', a: 'De bouw betaal je eenmalig: de helft bij akkoord, de rest bij livegang. Het maandbedrag betaal je maandelijks per factuur of automatische incasso.' },
  { q: 'Kan ik een websitepakket opzeggen?', a: 'Na de eerste 12 maanden is het pakket maandelijks opzegbaar. Je domein en website zetten we dan kosteloos naar jou over.' },
  { q: 'Is de website van mij?', a: 'Ja. Na betaling van de bouw zijn de teksten, foto’s en het ontwerp van jou. Bij opzeggen krijg je alles mee.' },
  { q: 'Wat als ik iets wil dat niet in een pakket staat?', a: 'Dan krijg je vooraf een vaste prijs. Voor CRM, ERP en grotere platformen maken we altijd een offerte op maat na een kort gesprek.' }
];

export default function Prijzen() {
  const ld = graph(
    webPageLd({ path: '/prijzen', name: title, description, dateModified: '2026-12-23' }),
    { '@type': 'OfferCatalog', '@id': abs('/prijzen#pakketten'), name: 'Pakketten en prijzen van Lorvex', itemListElement: [...bestelOffers, ...plans.map(planOffer)] },
    faqLd(faq, '/prijzen'),
    breadcrumbLd([{ name: 'Prijzen', path: '/prijzen' }])
  );
  return (
    <>
      <PageHero eyebrow="Prijzen" title="Heldere *prijzen*, alles geregeld." intro={`Bekijk het bestelsysteem voor de horeca of kies een pakket van ons webbureau.`} />

      <section className="wrap -mt-10 pb-24">
        <article className="mb-14 rounded-3xl bg-night p-8 text-white">
          <h2 className="text-3xl font-semibold">Lorvex Bestellen</h2>
          <p className="my-5 max-w-[66ch] leading-relaxed">{bestelPrijs}</p>
          <Link className="btn-light" href="/#prijs">Vergelijk Basic en Pro</Link>
        </article>
        <h2 className="mb-5 text-3xl font-semibold">Webbureaupakketten exclusief btw</h2>
        <p className="mb-10 max-w-[70ch] rounded-[24px] border border-line bg-white px-6 py-5 text-[16px] leading-relaxed text-muted">
          <b className="font-semibold text-ink">Kort antwoord:</b> bij Lorvex, webbureau in Alkmaar, kost een website van 4 pagina’s {euro(PRICE_FROM)} eenmalig en {euro(MONTHLY_FROM)} per maand voor hosting, domein, mail en onderhoud. Je ziet eerst gratis een voorbeeldontwerp. {VAT_NOTE}
        </p>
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
                  <Link href={`/contact?pakket=${p.slug}#voorbeeldontwerp`} className={p.highlight ? 'btn-primary w-full justify-center' : 'btn w-full justify-center border border-line bg-white'}>Kies {p.name}</Link>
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
            <h2 className="text-[28px] font-semibold tracking-tight">Betaling van webbureaupakketten</h2>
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
      <JsonLd data={ld} />
    </>
  );
}
