import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Code2, Compass, Layers, Server, Sparkles, Wrench } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Counter from '@/components/Counter';
import TiltCard from '@/components/TiltCard';
import CtaBand from '@/components/CtaBand';
import { Reveal, SplitHeading } from '@/components/Reveal';
import { stack } from '@/lib/content';
import { site } from '@/lib/site';
import { LogoMark } from '@/components/Logo';
import JsonLd from '@/components/JsonLd';
import { abs, breadcrumbLd, graph, ORG_ID, pageMetadata, PERSON_ID } from '@/lib/seo';

const description = 'Lorvex is een webbureau in Alkmaar, opgericht door developer Robert Rocha. Websites vanaf €350, webshops, CRM, ERP en AI, met direct contact met de bouwer.';

export const metadata: Metadata = pageMetadata({ title: 'Over Lorvex, webbureau in Alkmaar', description, path: '/over', ogTitle: 'Over Lorvex', kicker: 'Webbureau in Alkmaar' });

const a = 'underline decoration-ink/30 underline-offset-4 hover:decoration-ink';
const facts: [string, ReactNode][] = [
  ['Bedrijfsnaam', 'Lorvex (lorvex.nl), webbureau en AI tech company'],
  ['Wat we doen', 'Websites, webshops, online bestellen zonder commissie, CRM en ERP op maat, web apps, SaaS, apps, AI-automatisering en SEO'],
  ['Vestiging', 'Alkmaar, Noord-Holland'],
  ['Werkgebied', <>{site.areas.join(', ')} en online in heel Nederland. <Link href="/werkgebied" className={a}>Bekijk het werkgebied</Link></>],
  ['Oprichter', 'Robert Rocha, developer en systeembeheerder'],
  ['Ervaring', '5 jaar als developer en systeembeheerder'],
  ['Werkwijze', 'Gratis voorbeeldontwerp, daarna een vast pakket: website vanaf €350, hosting en onderhoud per maand'],
  ['Contact', <>Bel <a href={site.phoneHref} className={a}>{site.phone}</a> · WhatsApp <a href={site.whatsapp} className={a}>{site.whatsappNumber}</a> · <a href={`mailto:${site.email}`} className={a}>{site.email}</a></>],
  ['Online', <><a href={site.googleProfile} target="_blank" rel="noopener" className={a}>Google Bedrijfsprofiel</a> · <a href={site.instagram} target="_blank" rel="noopener me" className={a}>Instagram {site.instagramHandle}</a></>],
  ['Let op', 'Lorvex (lorvex.nl) heeft geen band met andere merken of apps die ook Lorvex heten.']
];

const values = [
  { icon: Compass, t: 'Eerst begrijpen', d: 'Ik kijk naar je bedrijf en je klanten voordat ik iets ontwerp.' },
  { icon: Layers, t: 'Ontwerp en bouw', d: 'UI/UX, front-end en back-end in één hand. Van schets tot productie.' },
  { icon: Server, t: 'Techniek geregeld', d: 'Als systeembeheerder regel ik ook hosting, mail, data en beveiliging.' },
  { icon: Sparkles, t: 'Slim automatiseren', d: 'AI-agents en koppelingen waar ze je echt tijd besparen.' },
  { icon: Code2, t: 'Modern en snel', d: 'React, Next.js, Node.js en Docker. Gebouwd om lang mee te gaan.' },
  { icon: Wrench, t: 'Blijven helpen', d: 'Onderhoud inbegrepen en een directe lijn. Bel wanneer je me nodig hebt.' }
];

export default function Over() {
  return (
    <>
      <PageHero eyebrow="Over Lorvex" title="Een webbureau uit *Alkmaar*." intro={`${site.oneLiner} Opgericht in ${site.city} door Robert Rocha, met één doel: technologie die jouw zaak laat groeien en zorgt dat je geen klant mist.`} />

      <section className="wrap grid gap-12 pb-[clamp(96px,12vw,170px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow">Wie we zijn</p>
          <SplitHeading text="Techniek die *werkt* voor je zaak." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
        </div>
        <Reveal>
          <div className="grid gap-5 text-[17px] leading-[1.75] text-muted">
            <p>Lorvex is een webbureau en AI tech company uit Alkmaar. We ontwerpen en bouwen websites, webshops, CRM- en ERP-systemen, web apps, SaaS-platformen en apps, en we zetten AI in waar het ondernemers echt tijd en klanten oplevert: een assistent die WhatsApp-berichten beantwoordt, een agent die afspraken in de agenda zet of software die administratie overneemt.</p>
            <p>We werken voor het mkb in Alkmaar en de rest van Noord-Holland: installateurs, bouwbedrijven, salons, coaches, praktijken en startende SaaS-bedrijven. Klein genoeg om direct bereikbaar te zijn, technisch sterk genoeg om ook complexe platformen te bouwen en te beheren.</p>
            <p>De werkwijze is simpel. Je krijgt eerst een gratis voorbeeld. Kies je daarna voor Lorvex, dan betaal je de bouw eenmalig en één vast maandbedrag voor hosting, mail en onderhoud. Een website begint bij €350. En na de livegang bel of app je gewoon wanneer je me nodig hebt.</p>
          </div>
        </Reveal>
      </section>

      <section id="robert" className="wrap grid scroll-mt-28 items-center gap-14 pb-[clamp(96px,12vw,170px)] lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <div className="relative aspect-[4/5] max-w-[540px] overflow-hidden rounded-[36px] bg-night shadow-glow">
            <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/[.12] blur-3xl" />
            <div className="absolute inset-0 grid place-items-center"><LogoMark className="w-[38%] text-white" title="Lorvex" /></div>
          </div>
        </Reveal>
        <div>
          <p className="eyebrow">De oprichter</p>
          <SplitHeading text="Hoi, ik ben *Robert*." className="h2 mt-4" />
          <Reveal delay={0.15}>
            <p className="lead mt-8">Ik ben 24 en kom uit {site.city}. Ik heb een opleiding als developer en kennis van technische systemen vanuit mijn werk als systeembeheerder. De afgelopen vijf jaar bouwde ik websites, web apps en SaaS voor ondernemers.</p>
            <p className="lead mt-5">Ik ontwerp en bouw zelf. Websites, web apps, SaaS en apps, en de systemen erachter. Ik moderniseer bestaande software, koppel API&apos;s en zet AI-agents in waar dat tijd bespaart.</p>
            <p className="lead mt-5">Ik kijk niet alleen naar hoe iets eruitziet, maar naar wat het oplevert: meer aanvragen, minder gemiste klanten en minder handwerk. Bekijk wat ons <Link href="/webbureau" className="underline underline-offset-4">webbureau in Alkmaar</Link> doet, of <Link href="/" className="underline underline-offset-4">Lorvex Bestellen</Link> voor de horeca.</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[{ n: 5, s: '', l: 'uitgelichte projecten' }, { n: 5, s: '', l: 'jaar ervaring' }, { n: 24, s: '', l: 'jaar, uit Alkmaar' }].map((x) => (
              <Reveal key={x.l}>
                <p className="text-[clamp(44px,4.6vw,72px)] font-semibold leading-none tracking-[-0.04em]" style={{ fontStretch: '110%' }}><Counter to={x.n} suffix={x.s} /></p>
                <p className="mt-2 text-[14px] text-muted">{x.l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-[clamp(96px,12vw,170px)]">
        <div className="wrap">
          <p className="eyebrow">Hoe we werken</p>
          <SplitHeading text="Wat je van me kunt *verwachten*." className="h2 mt-4" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={(i % 3) * 0.08}>
                <TiltCard>
                  <div className="card flex h-full min-h-[220px] flex-col p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent"><v.icon size={22} strokeWidth={1.7} /></span>
                    <h3 className="h3 mt-auto pt-8 text-[24px]">{v.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.d}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 pt-[clamp(96px,12vw,170px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow">Bedrijfsgegevens</p>
          <SplitHeading text="Lorvex in het *kort*." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
        </div>
        <Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="font-mono text-[12px] uppercase tracking-[.1em] text-soft">{k}</dt>
                <dd className="text-[16px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="wrap py-[clamp(96px,12vw,170px)]">
        <p className="eyebrow">Stack en kennis</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {stack.map((s, i) => (
            <Reveal key={s} delay={i * 0.04}><span className="inline-block rounded-full border border-line bg-white px-6 py-3 text-[clamp(16px,1.4vw,20px)] font-medium shadow-card">{s}</span></Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Zullen we kennismaken?" />
      <JsonLd data={graph(
        { '@type': 'AboutPage', '@id': `${abs('/over')}#webpage`, url: abs('/over'), name: 'Over Lorvex, webbureau in Alkmaar', description, inLanguage: 'nl-NL', about: { '@id': ORG_ID }, mainEntity: { '@id': PERSON_ID } },
        breadcrumbLd([{ name: 'Over Lorvex', path: '/over' }])
      )} />
    </>
  );
}
