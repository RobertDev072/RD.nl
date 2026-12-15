import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { Reveal, SplitHeading } from '@/components/Reveal';
import { site } from '@/lib/site';
import { areas, areaSlug, werkgebiedFaq } from '@/lib/werkgebied';
import { abs, areaServedLd, breadcrumbLd, BUSINESS_ID, faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';

const title = 'Werkgebied: website laten maken in Noord-Holland';
const description = 'Lorvex, webbureau in Alkmaar, bouwt websites en webshops voor ondernemers in Heiloo, Heerhugowaard, Bergen, Castricum, Schagen, Den Helder en verder.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/werkgebied', ogTitle: 'Werkgebied: Alkmaar en heel Noord-Holland', kicker: 'Werkgebied' });

export default function Werkgebied() {
  const ld = graph(
    webPageLd({ path: '/werkgebied', name: title, description, dateModified: '2026-12-15' }),
    {
      '@type': 'Service',
      '@id': `${abs('/werkgebied')}#service`,
      name: 'Website laten maken in Noord-Holland',
      serviceType: 'Webdesign en webontwikkeling',
      provider: { '@id': BUSINESS_ID },
      areaServed: areaServedLd(),
      url: abs('/werkgebied')
    },
    faqLd(werkgebiedFaq, '/werkgebied'),
    breadcrumbLd([{ name: 'Werkgebied', path: '/werkgebied' }])
  );

  return (
    <>
      <PageHero eyebrow="Werkgebied" title="Vanuit Alkmaar, voor heel *Noord-Holland*." intro={`${site.oneLiner} We werken voor ondernemers in de hele provincie, en online in de rest van Nederland. Hieronder per plaats wat je kunt verwachten.`}>
        <ul className="flex flex-wrap gap-2">
          {areas.map((a) => (
            <li key={a.name}><a href={`#${areaSlug(a.name)}`} className="chip hover:border-ink"><MapPin size={14} />{a.name}</a></li>
          ))}
        </ul>
      </PageHero>

      <section className="wrap grid gap-4 pb-[clamp(80px,10vw,140px)] md:grid-cols-2">
        {areas.map((a, i) => (
          <Reveal key={a.name} delay={(i % 2) * 0.06}>
            <article id={areaSlug(a.name)} className="card h-full scroll-mt-28 p-[clamp(24px,3vw,40px)]">
              <h2 className="h3 text-[clamp(26px,2.4vw,36px)]">Website laten maken in {a.name}</h2>
              {a.kernen.length > 1 && <p className="mt-3 font-mono text-[12px] uppercase tracking-[.1em] text-muted">{a.kernen.join(' · ')}</p>}
              {a.text.map((t) => <p key={t.slice(0, 24)} className="mt-4 text-[16.5px] leading-[1.7] text-muted">{t}</p>)}
              {a.links && (
                <ul className="mt-6 grid gap-2">
                  {a.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="inline-flex items-center gap-2 text-[15px] font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{l.label} <ArrowRight size={14} /></Link></li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        ))}
      </section>

      <section className="border-y border-line bg-white py-[clamp(80px,10vw,140px)]">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="eyebrow">Overal hetzelfde</p>
            <SplitHeading text="Eén prijs, één *aanspreekpunt*." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
            <Reveal delay={0.2}>
              <p className="lead mt-6 max-w-[46ch]">Waar je ook zit: een website van 4 pagina’s kost €350 eenmalig en €25 per maand voor hosting, domein, mail en onderhoud (excl. btw). Je ziet eerst gratis een voorbeeldontwerp.</p>
              <Link href="/prijzen" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Bekijk alle prijzen <ArrowRight size={15} /></Link>
            </Reveal>
          </div>
          <Faq items={werkgebiedFaq} />
        </div>
      </section>

      <div className="pt-[clamp(80px,10vw,140px)]"><CtaBand /></div>
      <JsonLd data={ld} />
    </>
  );
}
