import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Star } from 'lucide-react';
import Hero from '@/components/home/Hero';
import ServicesGrid from '@/components/home/ServicesGrid';
import FlowStory from '@/components/home/FlowStory';
import ProjectsRail from '@/components/home/ProjectsRail';
import CaseHighlight from '@/components/home/CaseHighlight';
import Process from '@/components/home/Process';
import Marquee from '@/components/Marquee';
import Counter from '@/components/Counter';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { Reveal, SplitHeading } from '@/components/Reveal';
import { projects, stack } from '@/lib/content';
import { site } from '@/lib/site';
import { getArticles } from '@/lib/kennisbank';
import { areaSlug } from '@/lib/werkgebied';
import { faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';
import ArticleCard from '@/components/ArticleCard';
import { LogoMark } from '@/components/Logo';

const title = 'Lorvex, webbureau in Alkmaar | Websites vanaf €350';

export const metadata: Metadata = pageMetadata({
  title,
  absoluteTitle: true,
  description: site.description,
  path: '/webbureau',
  ogTitle: 'Webbureau in Alkmaar',
  kicker: 'Websites vanaf €350 · gratis voorbeeldontwerp'
});

// Vragen met concrete, citeerbare antwoorden (prijzen, werkgebied, resultaten). Prijzen: src/lib/pricing.ts.
const faq = [
  { q: 'Wat kost een website laten maken in Alkmaar?', a: 'Bij Lorvex kost een website van 4 pagina’s €350 eenmalig, plus €25 per maand voor hosting, domein, mail en onderhoud (excl. btw). Je ziet eerst gratis een voorbeeldontwerp. Alle pakketten, van webshop tot CRM en ERP, staan op de prijzenpagina.' },
  { q: 'Wat is Lorvex?', a: `${site.oneLiner} Eigenaar en bouwer is ${site.owner}. Je hebt direct contact met hem, zonder accountmanager of ticketsysteem.` },
  { q: 'Welk webbureau in Alkmaar bouwt webshops zonder commissie?', a: 'Lorvex bouwt webshops en bestelsites waarbij je geen commissie per bestelling betaalt. Een webshop kost €1.495 eenmalig plus €79 per maand; voor grotere webshops met maatwerk zijn de kosten vanaf €2.495 plus €129 per maand (excl. btw). Hewitt & Hewitt haalde zo in de eerste 3 dagen €834 omzet uit 17 bestellingen.' },
  { q: 'Krijg ik eerst een voorbeeld te zien?', a: 'Ja. Je krijgt gratis een voorbeeldontwerp voordat je iets betaalt. Pas als je verder wilt, betaal je de helft van de bouw; de rest bij de livegang.' },
  { q: 'Bouwt Lorvex ook CRM, ERP en apps?', a: 'Ja. Een CRM op maat begint bij €2.950 en een ERP bij €5.950. Daarnaast bouwen we web apps, SaaS-platformen en apps voor iPhone en Android.' },
  { q: 'Wat doet AI-automatisering voor mijn bedrijf?', a: 'Een AI-assistent volgt aanvragen via WhatsApp op, checkt je agenda en plant afspraken in. Jij krijgt alleen een seintje. Dat begint bij €99 per maand.' },
  { q: 'In welke plaatsen werkt Lorvex?', a: `In ${site.areas.slice(0, -1).join(', ')} en ${site.areas.at(-1)}, en de rest van ${site.region}. Online werken we voor ondernemers in heel Nederland.` },
  { q: 'Zorg je dat ik gevonden word in Google?', a: 'Ja. Elke site krijgt een SEO-basis, een snelle laadtijd en structured data, en ik help met je Google Bedrijfsprofiel. Voor maandelijks werk aan je vindbaarheid is er het SEO-pakket van €149 per maand.' },
  { q: 'Hoe neem ik contact op?', a: `Bel ${site.phone} of stuur een WhatsApp naar ${site.whatsappNumber}. Je kunt ook via het contactformulier een gratis voorbeeldontwerp aanvragen. Je spreekt mij, de bouwer, direct.` }
];

export default function Home() {
  const ld = graph(webPageLd({ path: '/webbureau', name: title, description: site.description }), faqLd(faq, '/webbureau'));
  const reviews = site.googleReviews;
  return (
    <>
      <Hero />

      <CaseHighlight />

      <section className="border-y border-line bg-white/60 py-7 backdrop-blur">
        <Marquee
          items={[...projects.map((p) => p.name), ...stack.slice(0, 6)].map((t, i) => (
            <span key={i} className="flex items-center gap-16 text-[clamp(22px,2.2vw,32px)] font-semibold tracking-tight text-ink/35" style={{ fontStretch: '115%' }}>
              {t}<span className="h-2 w-2 rounded-full bg-accent/40" />
            </span>
          ))}
        />
      </section>

      <ServicesGrid />

      <section className="relative border-y border-line bg-white">
        <FlowStory />
      </section>

      <ProjectsRail />

      <section className="relative overflow-hidden bg-white py-[clamp(96px,12vw,180px)]">
        <div aria-hidden className="absolute -left-40 top-1/3 h-[60vh] w-[60vh] rounded-full bg-haze/40 blur-[120px]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-[520px] overflow-hidden rounded-[36px] bg-night shadow-glow">
              <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/[.12] blur-3xl" />
              <div className="absolute inset-0 grid place-items-center"><LogoMark className="w-[38%] text-white" title="Lorvex" /></div>
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 text-white backdrop-blur">
                <span><b className="block">{site.owner}</b><span className="text-[13px] text-white/70">Developer · {site.city}</span></span>
                <span className="font-script text-[34px] text-white/80">Lorvex</span>
              </div>
            </div>
          </Reveal>
          <div>
            <p className="eyebrow">Achter Lorvex</p>
            <SplitHeading text="Hoi, ik ben Robert. Van *schets* tot productie." className="h2 mt-4" />
            <Reveal delay={0.2}>
              <p className="lead mt-8 max-w-[56ch]">Ik ben 24, kom uit Alkmaar en heb een opleiding als developer, met kennis van technische systemen vanuit mijn werk als systeembeheerder. De afgelopen vijf jaar bouwde ik websites, web apps en SaaS voor ondernemers.</p>
              <p className="lead mt-5 max-w-[56ch]">Ik ontwerp en bouw zelf: UI/UX, front-end en back-end. Je hebt dus direct contact met de bouwer, zonder accountmanager of ticketsysteem. Ik moderniseer bestaande systemen, koppel API&apos;s en zet AI-agents in waar dat je tijd bespaart.</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {[{ n: 5, s: '', l: 'uitgelichte projecten' }, { n: 5, s: ' jaar', l: 'ervaring' }, { n: 350, s: '', l: 'startprijs website', p: '€' }, { n: 1, s: '', l: 'directe lijn' }].map((x) => (
                <Reveal key={x.l}>
                  <p className="text-[clamp(40px,4vw,64px)] font-semibold leading-none tracking-[-0.04em]" style={{ fontStretch: '110%' }}>{x.p}<Counter to={x.n} suffix={x.s} /></p>
                  <p className="mt-2 text-[14px] text-muted">{x.l}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-12"><Link href="/over" className="btn-primary">Meer over Lorvex <ArrowRight size={17} /></Link></Reveal>
          </div>
        </div>
      </section>

      <Process />

      <section className="wrap grid gap-4 pb-[clamp(96px,12vw,180px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]">
        <Reveal>
          <div className="card h-full p-[clamp(28px,4vw,48px)]">
            <p className="eyebrow">Werkgebied</p>
            <h2 className="h3 mt-4 text-[clamp(28px,3vw,44px)]">Webbureau in Alkmaar, voor heel Noord-Holland.</h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-muted">Kennismaken kan op de zaak, telefonisch of via video. Online werken we voor ondernemers in heel Nederland.</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {site.areas.map((a) => (
                <li key={a}><Link href={`/werkgebied#${areaSlug(a)}`} className="chip hover:border-ink"><MapPin size={14} />{a}</Link></li>
              ))}
            </ul>
            <Link href="/werkgebied" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Bekijk het werkgebied <ArrowRight size={15} /></Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card flex h-full flex-col bg-night p-[clamp(28px,4vw,48px)] text-white">
            <p className="eyebrow text-white/60">Reviews</p>
            <h2 className="h3 mt-4 text-[clamp(26px,2.6vw,38px)]">Lorvex op Google</h2>
            {reviews.count >= 5 ? (
              <p className="mt-4 flex items-center gap-2 text-[18px] font-semibold"><Star size={18} className="fill-white" /> {reviews.rating.toLocaleString('nl-NL', { minimumFractionDigits: 1 })} uit {reviews.count} reviews</p>
            ) : (
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">Werkte je met Lorvex? Een eerlijke review helpt andere ondernemers kiezen en helpt ons gevonden te worden.</p>
            )}
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href={site.googleReview} target="_blank" rel="noopener" className="btn-light"><Star size={16} /> Schrijf een review</a>
              <a href={site.googleProfile} target="_blank" rel="noopener" className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10">Bekijk profiel <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="wrap pb-[clamp(96px,12vw,180px)]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Kennisbank</p>
            <SplitHeading text="Eerlijke uitleg, *zonder* jargon." className="h2 mt-4 max-w-[16ch] text-[clamp(38px,4.4vw,72px)]" />
          </div>
          <Reveal><Link href="/kennisbank" className="btn-ghost">Alle artikelen <ArrowRight size={16} /></Link></Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {getArticles().slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 0.08}><ArticleCard a={a} big={i === 0} /></Reveal>)}
        </div>
      </section>

      <section className="wrap grid gap-12 pb-[clamp(96px,12vw,180px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow">Veelgestelde vragen</p>
          <SplitHeading text="Website laten maken in *Alkmaar*." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
          <Reveal delay={0.2}><p className="lead mt-6 max-w-[40ch]">{site.oneLiner} Ook actief in {site.areas.slice(1, 6).join(', ')} en de rest van {site.region}.</p></Reveal>
        </div>
        <Reveal><Faq items={faq} /></Reveal>
      </section>
      <CtaBand />
      <JsonLd data={ld} />
    </>
  );
}
