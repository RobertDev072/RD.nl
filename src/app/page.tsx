import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Calculator as CalculatorIcon, Check, LayoutDashboard, Globe, HandPlatter, ReceiptText, Smartphone, QrCode } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { Showreel } from '@/components/bestellen/Showcase';
import Kitchen from '@/components/bestellen/Kitchen';
import Calculator from '@/components/bestellen/Calculator';
import css from '@/components/bestellen/bestellen.module.css';
import { getProject, projects } from '@/lib/content';
import { bestelPrijs, bestelPakketten, bestelInbegrepen, bestelInrichting, euro } from '@/lib/pricing';
import { getArticles } from '@/lib/kennisbank';
import { abs, faqLd, graph, ORG_ID, pageMetadata, webPageLd } from '@/lib/seo';

const title = 'Bestelsysteem voor je restaurant, 0% commissie | Lorvex';
const description = `Eigen bestelsysteem voor restaurants, snackbars en afhaalzaken. Vanaf ${euro(bestelPakketten[0].monthly)} per maand na de inrichting, 0% commissie aan Lorvex. Bekijk de demo.`;
const home = pageMetadata({title, description, path: '/', absoluteTitle: true, ogTitle: 'Bestellen via je eigen site', kicker: 'Lorvex Bestellen · 0% commissie'});

// Vaste volgorde: eerst de vragen waarmee een ondernemer begint, daarna per soort zaak.
const guides = ['wat-kost-een-eigen-bestelsysteem', 'alternatief-voor-thuisbezorgd', 'bestelapp-voor-je-restaurant', 'bestelsysteem-voor-snackbars', 'bestelsysteem-voor-pizzerias', 'bestelsysteem-voor-sushirestaurants'];

const poster = { url: '/bestellen/vaste-gasten.jpg', width:1280, height:720, alt:'Vaste gasten? Lorvex Bestellen met 0% commissie op directe orders.' };
export const metadata = {
  ...home,
  openGraph:{ ...home.openGraph, images:[poster] },
  twitter:{ ...home.twitter, images:[poster] }
};

const faq = [
  {q:'Wat is Lorvex Bestellen?', a:'Lorvex Bestellen is een online bestelsysteem voor restaurants, snackbars en afhaalzaken in Nederland. Je krijgt een eigen bestelpagina in je huisstijl voor afhalen en bezorgen. Lorvex komt uit Alkmaar en Robert Rocha bouwt het systeem.'},
  {q:'Kan ik bestellingen ontvangen zonder eigen website?', a:'Ja. Je bestelpagina is ook je online menukaart, met je eigen naam, logo en gerechten. Deel de link via je Google-bedrijfsprofiel, Instagram of een QR-code op de toonbank.'},
  {q:'Wat betekent 0% commissie bij Lorvex?', a:'Lorvex ontvangt geen percentage van je directe bestellingen. Je betaalt eerst de inrichting en daarna het maandpakket. Je betaalt je eigen Mollie-tarief per online betaling. Voor bestellingen via Thuisbezorgd blijven de kosten uit je platformcontract gelden.'},
  {q:'Ik heb al een website. Wat verandert er?', a:'Je houdt je website en je webbouwer. We maken een bestelpagina in je huisstijl, bijvoorbeeld op bestel.jouwzaak.nl. Jij of je webbouwer zet een knop ‘Bestel online’ bij je menukaart. De rest van je site blijft staan.'},
  {q:'Kan ik Thuisbezorgd blijven gebruiken?', a:'Ja. Je kunt beide kanalen naast elkaar gebruiken. Je vaste gasten kunnen direct bij je bestellen via je site of een QR-code op je eigen menukaart. Voor rechtstreekse bestellingen regel je zelf het afhalen of bezorgen.'},
  {q:'Hoe komt het geld op mijn rekening?', a:'Je koppelt je eigen Mollie-account. Gasten betalen online via iDEAL en Mollie betaalt uit volgens je eigen afspraken. Lorvex houdt geen percentage in. Je betaalt wel transactiekosten aan je betaalprovider.'},
  {q:'Wat kost Lorvex Bestellen?', a:bestelPrijs},
  {q:'Hoe werkt de proefmaand?', a:'Vraag een plek aan. Als er plek is en je de bestellink actief deelt via flyers of QR in je zaak, zetten we je menu met je logo live. Na 30 dagen beslis je met Robert of je doorgaat. Bij stoppen betaal je Lorvex niets. Mollie rekent eventuele kosten voor geslaagde betalingen volgens je eigen tarief.'},
  {q:'Werkt mijn bonprinter ook?', a:'Stuur het merk, het model en het type aansluiting mee. We controleren eerst of de printer samenwerkt met je apparaat en bespreken vooraf de kosten van een koppeling.'},
  {q:'Kan ik mijn vaste gasten laten sparen?', a:'Ja, als uitbreiding. Je kiest zelf de beloning en het aantal bestellingen. Denk aan een gratis drankje bij de vijfde bestelling. De kosten van het spaarprogramma spreken we vooraf af.'}
];

export default function Home() {
  const hewitt = getProject('hewitt-hewitt')!;
  const articles = getArticles();
  const reading = guides.map(slug => articles.find(a => a.slug === slug)!);
  return (
    <div className={css.page}>
      <div className={css.wrap}>
        <section className={css.hero} aria-label="Lorvex Bestellen">
          <div>
            <p className={css.kicker + ' anim-fade-up'}><HandPlatter /> Bestelsysteem voor restaurants en afhaalzaken</p>
            <h1 className={css.title}>
              <span className="anim-fade-up">Vaste gasten?</span>{' '}
              <span className="anim-fade-up" style={{animationDelay:'.1s'}}>Laat ze direct</span>{' '}
              <span className="anim-fade-up" style={{animationDelay:'.2s'}}><i>bestellen.</i></span>
            </h1>
          </div>
          <Showreel campaign />
          <div>
            <p className={css.lead + ' anim-fade-up'}>Bereik nieuwe gasten via Thuisbezorgd. Geef vaste gasten je eigen online menukaart. Lorvex rekent 0% commissie op directe bestellingen.</p>
            <div className={css.actions + ' anim-fade-up'}>
              <a className="btn-primary" href="#proefmaand">Probeer 30 dagen <ArrowUpRight size={17} /></a>
              <a className="btn-ghost" href="#systeem">Bekijk de demo <ArrowDown size={17} /></a>
            </div>
            <a href="#prijs" className="mt-5 inline-block text-[clamp(12px,1vw,15px)] font-medium text-muted hover:underline">
              Basic {euro(bestelPakketten[0].setup)} inrichting, daarna {euro(bestelPakketten[0].monthly)} per maand incl. btw.
            </a>
          </div>
        </section>

      </div>
      <section id="proefmaand" className={css.block+' bg-[#ecebe6]'}>
        <div className={css.wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={css.kicker}><Globe/> Voor restaurants, snackbars en afhaalzaken</p>
              <h2 className={css.heading+' mt-5 max-w-[20ch]'}>Probeer het met je eigen menu.</h2>
            </div>
            <a className="btn-primary" href="#contact">Vraag een proefmaand aan <ArrowUpRight size={17}/></a>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {([
              [Smartphone,'Een bestelpagina voor je zaak','Robert zet je kaart en logo online. Heb je al een site? Voeg een bestelknop toe. Heb je er nog geen? Gebruik de bestelpagina als je online menukaart.'],
              [QrCode,'Deel je eigen bestellink','Zet je link op je Google-profiel en Instagram. Gebruik een QR op je toonbank of bij afhaalorders. Voor flyers bij platformorders gelden de afspraken met dat platform.'],
              [ReceiptText,'Bekijk samen de cijfers','Na 30 dagen bekijken we hoeveel bestellingen direct binnenkwamen en wat je aan betalen kwijt was. Als je doorgaat, betaal je eerst de inrichting in één keer of in termijnen. Daarna start je abonnement.']
            ] as const).map(([Icon, name, copy]) =>
              <div key={name}>
                <Icon size={28} strokeWidth={1.6}/>
                <h3 className="mb-3 mt-4 text-2xl font-semibold tracking-tight">{name}</h3>
                <p className="max-w-[42ch] text-[16px] leading-relaxed text-muted">{copy}</p>
              </div>)}
          </div>
          <p className="mt-8 max-w-[75ch] text-sm leading-relaxed text-muted">Er zijn maximaal drie proefplekken tegelijk voor zaken die hun bestellink actief willen delen. Stop je na de proef, dan betaal je Lorvex niets. Eventuele transactiekosten van Mollie blijven voor je eigen rekening.</p>
        </div>
      </section>
      <div className={css.wrap}>
        <Kitchen>
          <Reveal>
            <p className={css.kicker}><LayoutDashboard/> Voor de eigenaar</p>
            <h2 className={css.heading+' mb-6 mt-5'}>Van nieuwe bestelling tot afhalen.</h2>
            <p className={css.lead}>Zie wat er betaald is en wanneer de bestelling klaar moet staan. Zet een uitverkocht gerecht op pauze of voeg zelf een nieuwe categorie toe.</p>
            <p className={css.lead+' mt-4'}>Ontvang hier een demobestelling en probeer het menu en de voorraad. Onder Mollie oefen je een terugstorting. Deze demo gebruikt fictieve gegevens.</p>
            <Showreel />
          </Reveal>
        </Kitchen>
      </div>
      <section id="praktijk" className={css.block+' bg-[#ecebe6]'}>
        <div className={css.wrap+' '+css.split}>
          <div className="relative mx-auto w-full max-w-[650px] pb-[10%] pr-[12%]">
            <Image src={hewitt.desktop} width={1440} height={900} alt="De bestelsite van Hewitt & Hewitt op desktop" className="w-full rounded-2xl shadow-lg" />
            <Image src={hewitt.mobile} width={786} height={1704} alt="De menukaart van Hewitt & Hewitt op een telefoon" className="absolute bottom-0 right-0 w-1/4 rounded-[clamp(10px,2vw,24px)] border-[5px] border-neutral-900 bg-white shadow-xl" />
          </div>
          <div>
            <p className={css.kicker}><Smartphone/> Klantverhaal uit Oterleek</p>
            <h2 className={css.heading+' my-5'}>Hewitt &amp; Hewitt</h2>
            <p className={css.lead}>De eigenaar is volgens Robert tevreden met de eigen bestelsite en wijst gasten vaker op de rechtstreekse bestelroute. Voor die bestellingen betaalt de zaak geen commissie aan Thuisbezorgd. Kosten voor domein, hosting en online betalen blijven meetellen.</p>
            <Link className="btn-primary mt-6" href={'/projecten/'+hewitt.slug}>Bekijk het klantverhaal <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
      <section id="voordeel" className={css.block+' bg-[#191916] text-white'}>
        <div className={css.wrap+' '+css.split}>
          <Reveal>
            <p className={css.kicker}><CalculatorIcon/> Pakketprijs</p>
            <h2 className={css.heading+' my-6'}>Wat betaal je aan Lorvex?</h2>
            <p className="max-w-[42ch] text-lg leading-relaxed text-white/80">Je betaalt eerst de inrichting, in één keer of in termijnen. Na betaling van de inrichting betaal je alleen het maandbedrag van Basic of Pro aan Lorvex.</p>
            <p className="mt-6 max-w-[48ch] text-sm leading-relaxed text-white/65">Lorvex regelt hosting, domein, zakelijke e-mail en onderhoud. Op directe bestellingen rekent Lorvex 0% commissie. De besparing blijft bij jou.</p>
            <Link href="/kennisbank/eigen-bestelsite-naast-thuisbezorgd" className="mt-6 inline-flex items-center gap-2 underline underline-offset-4">Wanneer loont een eigen bestelsite? <ArrowRight size={17}/></Link>
          </Reveal>
          <Calculator />
        </div>
      </section>
      <section id="prijs" className={css.wrap+' '+css.block}>
        <p className={css.kicker}><ReceiptText/> Prijzen inclusief btw</p>
        <h2 className={css.heading+' mt-5'}>Kies wat bij je zaak past.</h2>
        <p className="mt-5 max-w-[67ch] text-muted">{bestelInbegrepen} Voor standaardgebruik betaal je aan Lorvex alleen de inrichting en het gekozen maandpakket.</p>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {bestelPakketten.map(p => <article id={p.name.toLowerCase()} key={p.name} className="card flex scroll-mt-28 flex-col p-7 sm:p-9">
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-muted">{p.audience}</p>
            <p className="mt-6 text-base">Eerst de inrichting. {bestelInrichting(p)}.</p>
            <p className="mt-2"><strong className="text-[clamp(42px,5vw,64px)] leading-tight tracking-tighter">{euro(p.monthly)}</strong> per maand na betaling van de inrichting</p>
            <ul className="my-7 grid gap-3 border-t border-line pt-6">
              {p.features.map(item => <li key={item} className="flex items-start gap-3"><Check size={18} className="mt-1 shrink-0"/>{item}</li>)}
            </ul>
            <a className="btn-primary mt-auto self-start" href="#contact">Bespreek {p.name} <ArrowUpRight size={17}/></a>
          </article>)}
        </div>
        <p className="mt-5 text-sm text-muted">Bij online betalen betaal je transactiekosten rechtstreeks aan Mollie. Een bonprinter, spaarprogramma of maatwerk bespreek je apart.</p>
      </section>
      <section id="vragen" className={css.wrap+' '+css.split+' !items-start pb-24'}>
        <h2 className={css.heading}>Veelgestelde vragen</h2>
        <Faq items={faq}/>
      </section>
      <section id="uitleg" className={css.block+' bg-[#ecebe6]'}>
        <div className={css.wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={css.heading+' max-w-[18ch]'}>Eerst uitzoeken of het bij je zaak past?</h2>
            <Link className="btn-ghost" href="/kennisbank">Naar de kennisbank <ArrowUpRight size={17}/></Link>
          </div>
          <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
            {reading.map(a => <li key={a.slug} className="border-t border-ink/15">
              <Link href={'/kennisbank/'+a.slug} className="group flex items-center justify-between gap-5 py-5 text-lg font-semibold tracking-tight">
                {a.title}<ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1"/>
              </Link>
            </li>)}
          </ul>
        </div>
      </section>
      <section id="portfolio" className={'border-t border-line '+css.block}>
        <div className={css.wrap}>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className={css.kicker}><LayoutDashboard/> Portfolio</p>
              <h2 className={css.heading+' mt-4'}>Websites en software van Lorvex</h2>
            </div>
            <Link className="btn-ghost" href="/projecten">Alle projecten <ArrowUpRight size={17}/></Link>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {projects.filter(p => p.slug !== hewitt.slug).map(p => <ProjectCard key={p.slug} p={p}/>)}
          </div>
        </div>
      </section>
      <JsonLd data={graph(
        { ...webPageLd({path:'/', name:title, description}), mainEntity: {'@id':abs('/#bestellen')}, video: {'@id':abs('/#film')} },
        {
          '@type':'Service', '@id':abs('/#bestellen'), name:'Lorvex Bestellen', description,
          serviceType:'Online bestelsysteem voor restaurants, snackbars en afhaalzaken',
          areaServed:'Nederland', provider:{'@id':ORG_ID},
          offers:bestelPakketten.map(p => ({
            '@type':'Offer', name:'Lorvex Bestellen '+p.name, url:abs('/#'+p.name.toLowerCase()),
            description: 'Inrichting '+bestelInrichting(p)+'. Na volledige betaling start het maandpakket. '+bestelInbegrepen+' Je betaalt de transactiekosten aan Mollie.',
            priceSpecification:[
              {'@type':'UnitPriceSpecification',name:'Eenmalige inrichting',price:p.setup,priceCurrency:'EUR',valueAddedTaxIncluded:true},
              {'@type':'UnitPriceSpecification',name:'Maandpakket na inrichting',price:p.monthly,priceCurrency:'EUR',unitCode:'MON',valueAddedTaxIncluded:true}
            ]
          }))
        },
        {
          '@type':'VideoObject', '@id':abs('/#film'), name:'Vaste gasten? Laat ze direct bestellen.',
          description:'In 20 seconden zie je hoe een gast op de eigen menukaart van een restaurant bestelt en hoe de keuken de bestelling ontvangt.',
          inLanguage:'nl-NL', duration:'PT20S', uploadDate:'2026-12-20T00:58:00+01:00',
          thumbnailUrl:abs('/bestellen/vaste-gasten.jpg'), contentUrl:abs('/bestellen/lorvex-breed.mp4'),
          publisher:{'@id':ORG_ID}, about:{'@id':abs('/#bestellen')}
        },
        faqLd(faq,'/')
      )}/>
    </div>
  );
}
