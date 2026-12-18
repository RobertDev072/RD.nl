import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Calculator as CalculatorIcon, Check, ChefHat, Gift, Globe, HandPlatter, Printer, ReceiptText, Smartphone, Store } from 'lucide-react';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { Showreel, Showcase } from '@/components/bestellen/Showcase';
import Kitchen from '@/components/bestellen/Kitchen';
import Calculator from '@/components/bestellen/Calculator';
import css from '@/components/bestellen/bestellen.module.css';
import { getProject } from '@/lib/content';
import { bestelPrijs, bestellen, euro } from '@/lib/pricing';
import { faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';

const title = 'Lorvex Bestellen | Bestelsysteem voor de horeca';
const description = 'Laat gasten bestellen via je eigen website. Beheer je menukaart, betalingen en afhaaltijden. Lorvex rekent 0% commissie per bestelling.';
export const metadata = pageMetadata({title, description, path: '/', absoluteTitle: true, ogTitle: 'Bestellen via je eigen site', kicker: 'Lorvex Bestellen · 0% commissie'});

const faq = [
  {q:'Ik heb al een website. Wat verandert er?', a:'Je houdt je website en je webbouwer. We maken een bestelpagina in je huisstijl, bijvoorbeeld op bestel.jouwzaak.nl. Jij of je webbouwer zet een knop ‘Bestel online’ bij je menukaart. De rest van je site blijft staan.'},
  {q:'Kan ik Thuisbezorgd blijven gebruiken?', a:'Ja. Je kunt beide kanalen naast elkaar gebruiken. Je vaste gasten kunnen direct bij je bestellen via je site of een QR-code op je eigen menukaart. Voor rechtstreekse bestellingen regel je zelf het afhalen of bezorgen.'},
  {q:'Hoe komt het geld op mijn rekening?', a:'Je koppelt je eigen Mollie-account. Gasten betalen online via iDEAL en Mollie betaalt uit volgens je eigen afspraken. Lorvex houdt geen percentage in. Je betaalt wel transactiekosten aan je betaalprovider.'},
  {q:'Wat kost Lorvex Bestellen?', a:bestelPrijs},
  {q:'Werkt mijn bonprinter ook?', a:'Stuur het merk, het model en het type aansluiting mee. We controleren eerst of de printer samenwerkt met je apparaat en bespreken vooraf de kosten van een koppeling.'},
  {q:'Kan ik mijn vaste gasten laten sparen?', a:'Ja, als uitbreiding. Je kiest zelf de beloning en het aantal bestellingen. Denk aan een gratis drankje bij de vijfde bestelling. De kosten van het spaarprogramma spreken we vooraf af.'}
];

export default function Home() {
  const hewitt = getProject('hewitt-hewitt')!;
  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <section className={css.hero} aria-label="Lorvex Bestellen">
          <div>
            <p className={css.kicker + ' anim-fade-up'}><HandPlatter /> Bestelsysteem voor de horeca</p>
            <h1 className={css.title}>
              <span className="anim-fade-up">Bestellen via</span>{' '}
              <span className="anim-fade-up" style={{animationDelay:'.1s'}}>je eigen site<i>.</i></span>
            </h1>
            <p className={css.lead + ' anim-fade-up'}>Je gasten bestellen en betalen op je eigen website. De bestelling komt direct binnen in de keuken. Lorvex rekent 0% commissie.</p>
            <div className={css.actions + ' anim-fade-up'}>
              <Showreel />
              <a className="btn-ghost" href="#voordeel">Bereken je voordeel <ArrowDown size={17} /></a>
            </div>
            <a href="#prijs" className="mt-5 inline-block text-[clamp(12px,1vw,15px)] font-medium text-muted hover:underline">
              {bestellen.terms} × {euro(bestellen.setup / bestellen.terms)} of {euro(bestellen.setup)} eenmalig plus {euro(bestellen.monthly)} p/m incl. btw.
            </a>
          </div>
          <Showcase />
        </section>

        <Kitchen>
          <Reveal>
            <p className={css.kicker}><ChefHat/> In de keuken</p>
            <h2 className={css.heading+' mb-6 mt-5'}>Twee keer roti.<br/>Om half zeven.</h2>
            <p className={css.lead}>Op één bon zie je wat de gast heeft gekozen, of er al betaald is en wanneer de bestelling klaar moet staan.</p>
            <p className={css.lead+' mt-4'}>Probeer het zelf. Accepteer de demobon, bekijk de betaling of geef een stempel op de spaarkaart.</p>
            <p className="mt-7 flex max-w-md items-start gap-3 text-sm text-muted"><Printer size={19} className="shrink-0"/>Een bonprinter en een digitaal spaarprogramma zijn optionele uitbreidingen.</p>
          </Reveal>
        </Kitchen>
      </div>
      <section id="praktijk" className={'bg-[#ecebe6] '+css.block}>
        <div className={css.wrap+' '+css.split}>
          <Reveal className="relative overflow-hidden rounded-[24px] shadow-xl">
            <Image src={hewitt.desktop} alt="De menukaart van Hewitt & Hewitt op een groot scherm" unoptimized width={1440} height={900} className="h-auto w-full"/>
          </Reveal>
          <Reveal>
            <p className={css.kicker}><Store /> Oterleek</p>
            <h2 className={css.heading+' mb-5 mt-5'}>Hewitt &amp; Hewitt</h2>
            <p className={css.lead}>Bij Hewitt &amp; Hewitt kiezen gasten zelf hun roti, bami of bara. De keuken kan een uitverkocht gerecht meteen van de kaart halen.</p>
            <div className="my-7 flex gap-10">
              {hewitt.results?.slice(0,2).reverse().map(({label,value}) =>
                <p className="text-sm text-muted" key={label}><b className="mb-1 block text-4xl font-semibold tracking-tight text-ink lg:text-5xl">{value}</b>{label}</p>)}
            </div>
            <p className="max-w-md text-sm text-muted">{hewitt.resultsNote}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link className="btn-primary" href={'/projecten/'+hewitt.slug}>Bekijk het project <ArrowRight size={17}/></Link>
              <a className="inline-flex items-center gap-1 font-semibold" href={hewitt.url} target="_blank" rel="noopener">Naar de bestelsite <ArrowUpRight size={17}/></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={css.block+' '+css.wrap}>
        <p className={css.kicker}><Globe/> Waarom Lorvex?</p>
        <h2 className={css.heading+' mt-5 max-w-[19ch]'}>Je website blijft. Er komt een bestelknop bij.</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {([
            [Smartphone,'Je eigen menukaart','De knop ‘Bestel online’ opent je kaart in jouw huisstijl. Je webbouwer hoeft alleen de link te plaatsen.'],
            [ReceiptText,'Rust tijdens de spits','Bepaal je afhaaltijden en bezorggebied. Is de laatste portie verkocht? Zet het gerecht zelf uit, ook tijdens de service.'],
            [Gift,'Een reden om terug te komen','Zet je bestellink op de kaart of op een flyer in de tas. Met de optionele spaarkaart beloon je gasten die vaker rechtstreeks bestellen.']
          ] as const).map(([Icon,name,text],i) =>
            <Reveal delay={i*.08} key={name}>
              <Icon size={34} strokeWidth={1.6}/>
              <h3 className="mb-3 mt-4 text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="max-w-[40ch] text-[17px] leading-relaxed text-muted">{text}</p>
            </Reveal>)}
        </div>
      </section>
      <section id="voordeel" className={css.block+' bg-[#191916] text-white'}>
        <div className={css.wrap+' '+css.split}>
          <Reveal>
            <p className={css.kicker}><CalculatorIcon/> Rekenvoorbeeld</p>
            <h2 className={css.heading+' my-6'}>Wat houd je over per maand?</h2>
            <p className="max-w-[42ch] text-lg leading-relaxed text-white/80">Tel alleen bestellingen mee die van een platform naar je eigen site gaan. Vul je eigen tarieven inclusief btw in. Denk ook aan extra bezorgkosten als je zelf gaat bezorgen.</p>
            <p className="mt-6 max-w-[48ch] text-sm leading-relaxed text-white/65">De voorbeeldtarieven zijn aannames. We vergelijken maandkosten bij dezelfde omzet. De eenmalige inrichting van {euro(bestellen.setup)} telt mee bij de terugverdientijd. Het bereik van een platform en eventuele omzetveranderingen zijn buiten beschouwing gelaten.</p>
          </Reveal>
          <Calculator />
        </div>
      </section>
      <section id="prijs" className={css.wrap+' '+css.block+' '+css.split}>
        <div>
          <p className={css.kicker}><ReceiptText/> Prijzen inclusief btw</p>
          <h2 className={css.heading+' mt-5'}>Lorvex Bestellen</h2>
          <ul className="mt-8 grid gap-4 text-lg">
            {['Bestelpagina met je eigen logo en menukaart','Zelf gerechten, prijzen en tijden aanpassen','Afhalen en bezorgen in je eigen bezorggebied','Online betalen via je eigen Mollie-account','Bestellingen en omzet bekijken'].map(item =>
              <li key={item} className="flex items-start gap-3"><Check size={19} className="mt-1 shrink-0"/>{item}</li>)}
          </ul>
        </div>
        <div className="card p-7 sm:p-10">
          <p className="text-sm font-medium text-muted">Eenmalige inrichting</p>
          <p className="mb-2 mt-1 text-[clamp(48px,5vw,76px)] font-semibold leading-tight tracking-tighter">{euro(bestellen.setup)}</p>
          <p className="text-lg">Of {bestellen.terms} termijnen van {euro(bestellen.setup / bestellen.terms)}</p>
          <p className="mt-6 border-t border-line pt-6 text-2xl font-semibold tracking-tight">{euro(bestellen.monthly)} per maand</p>
          <p className="mt-1">Voor onderhoud en ondersteuning</p>
          <p className="mt-5 text-sm leading-relaxed text-muted">Alle bedragen zijn inclusief btw. {bestellen.extras} Voor een bonprinter, spaarprogramma of maatwerk krijg je vooraf een aparte prijs.</p>
          <a className="btn-primary mt-7" href="#contact">Plan een demo <ArrowUpRight size={17}/></a>
        </div>
      </section>
      <section id="vragen" className={css.wrap+' '+css.split+' !items-start pb-24'}>
        <h2 className={css.heading}>Veelgestelde vragen</h2>
        <Faq items={faq}/>
      </section>
      <JsonLd data={graph(webPageLd({path:'/', name:title, description}), faqLd(faq,'/'))}/>
    </div>
  );
}
