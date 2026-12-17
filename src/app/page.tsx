import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChefHat, CirclePercent, Globe, MessageCircle, Smartphone, Store } from 'lucide-react';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import OrdersHero from '@/components/home/OrdersHero';
import { requestUrl } from '@/components/home/orders';
import s from '@/components/home/orders.module.css';
import { getProject, getService } from '@/lib/content';
import { getPlan, priceLine, pricingTerms, VAT_NOTE } from '@/lib/pricing';
import { faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';
import { waLink } from '@/lib/site';

const title = 'Eigen bestelsysteem voor restaurants | Lorvex Orders';
const description = 'Laat gasten direct bestellen op je eigen restaurantwebsite. Afhalen, bezorgen en betalen met iDEAL, zonder commissie aan Lorvex. Probeer de interactieve demo.';
export const metadata = pageMetadata({
  title, absoluteTitle: true, description, path: '/',
  ogTitle: 'Jouw restaurant. Jouw bestelsite.', kicker: 'Lorvex Orders'
});

const plan = getPlan('pro-webshop')!;
const ordering = getService(plan.service)!;
const hewitt = getProject('hewitt-hewitt')!;

const benefits = [
  { icon: CirclePercent, title: '0% commissie', text: 'Je betaalt Lorvex een vast bedrag.' },
  { icon: Store, title: 'Jouw eigen merk', text: 'Je eigen domein, logo en huisstijl.' },
  { icon: ChefHat, title: 'Direct in de keuken', text: 'Een melding en bon bij elke bestelling.' }
];

const faq = [
  { q: 'Wat is de minimale looptijd?', a: pricingTerms[2] },
  { q: 'Welke kosten komen er per bestelling bij?', a: 'Lorvex rekent geen commissie per bestelling. Voor online betalingen betaal je de transactiekosten van je betaalprovider. Die hangen af van je contract en de gekozen betaalmethode.' },
  { q: 'Kan ik mijn huidige bestelplatform blijven gebruiken?', a: 'Ja. Je kunt beide naast elkaar gebruiken. Zet bijvoorbeeld de link naar je eigen menukaart op je website en een QR-code op je afhaaltassen. Zo vinden vaste gasten de volgende keer direct de weg naar jou.' },
  { q: 'Kan ik gerechten tijdelijk uitzetten?', a: 'Ja. Als de laatste portie is verkocht, zet je het gerecht in je beheeromgeving op uitverkocht. Daar pas je ook prijzen, foto’s en opties aan.' },
  { q: 'Hoe ziet mijn eigen bestelsite eruit?', a: 'Vertel Robert over je zaak en stuur je huidige website of menukaart mee als je die hebt. Je krijgt eerst een gratis voorbeeldontwerp in je eigen stijl. Daarna beslis je of je verder wilt.' }
];

const services = [
  { icon: Globe, label: 'Websites', slug: 'websites-laten-maken' },
  { icon: Store, label: 'Webshops', slug: 'webshop-laten-maken' },
  { icon: Smartphone, label: 'Apps op maat', slug: 'apps-laten-maken' }
];

export default function Home() {
  return (
    <div className={s.home}>
      <OrdersHero />
      <ul className={s.benefits} aria-label="Voordelen van Lorvex Orders">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon aria-hidden size={34} strokeWidth={1.6} />
            <div><h2>{title}</h2><p>{text}</p></div>
          </li>
        ))}
      </ul>

      <section id="werking" className={s.process}>
        <div>
          <p className={s.label}>Zo werkt het</p>
          <h2 className={s.heading}>Van menukaart <br />tot keukenbon.</h2>
          <Link className={s.textLink} href={`/diensten/${ordering.slug}`}>Bekijk alle functies <ArrowRight size={17} /></Link>
        </div>
        <ol>
          <li><h3>Je gast kiest een gerecht</h3><p>Op je eigen website bekijkt je gast het menu, kiest een portie en voegt extra’s toe.</p></li>
          <li><h3>Afhalen of laten bezorgen</h3><p>Je gast kiest een tijd en betaalt met iDEAL via Mollie. Jij bepaalt waar je bezorgt en wat het kost.</p></li>
          <li><h3>Je keuken krijgt de bestelling</h3><p>Op de bon staan de gerechten en de gekozen opties. In je dashboard zie je alle bestellingen en de omzet.</p></li>
        </ol>
      </section>

      <section id="klantverhaal" className={s.story}>
        <div>
          <p className={s.label}>Klantverhaal · Oterleek</p>
          <h2 className={s.heading}>{hewitt.name}</h2>
          <p className={s.body}>Van roti tot weekendspecials. Gasten bestellen hun favoriete Surinaamse gerechten rechtstreeks bij Hewitt &amp; Hewitt. De eigenaren beheren de kaart en de bezorging zelf.</p>
          <dl>
            {hewitt.results?.slice(0, 2).map(stat => (
              <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
            ))}
          </dl>
          <p className={s.note}>{hewitt.resultsNote}</p>
          <Link href={`/projecten/${hewitt.slug}`} className={s.textLink}>Bekijk het project <ArrowRight size={17} /></Link>
        </div>
        <a href={hewitt.url} target="_blank" rel="noopener noreferrer" className={s.shot}>
          <span>hewitt-hewitt.nl <ArrowUpRight size={16} /></span>
          <Image src={hewitt.desktop} width={2880} height={1800} sizes="(max-width: 860px) 90vw, 45vw" alt="Bekijk de bestelsite van Hewitt & Hewitt in een nieuw tabblad" />
        </a>
      </section>

      <section id="kosten" className={s.cost}>
        <div>
          <p className={s.label}>Kosten</p>
          <h2 className={s.heading}>Wat kost een eigen bestelsite?</h2>
          <p className={s.body}>Voor het ontwerp en de bouw betaal je eenmalig. Het maandbedrag dekt onder meer hosting, onderhoud en vier uur doorontwikkeling per maand.</p>
          <Link className={s.textLink} href="/prijzen">Alle prijzen en voorwaarden <ArrowRight size={17} /></Link>
        </div>
        <div className={s.offer}>
          <h3>Lorvex Orders</h3>
          <p>{priceLine(plan)}</p>
          <small>{VAT_NOTE} Transactiekosten van je betaalprovider komen daar nog bij.</small>
          <ul>{ordering.includes.map(item => <li key={item}><Check size={17} />{item}</li>)}</ul>
          <Link href={requestUrl} className={s.primary}>Vraag gratis ontwerp aan <ArrowUpRight size={18} /></Link>
        </div>
      </section>

      <section className={s.faq}>
        <div>
          <h2 className={s.heading}>Veelgestelde vragen</h2>
          <a className={s.textLink} href={waLink('Hoi Robert, ik heb een vraag over Lorvex Orders voor mijn restaurant.')}>
            <MessageCircle size={18} /> Stel je vraag aan Robert
          </a>
        </div>
        <Faq items={faq} />
      </section>

      <section id="diensten" className={s.services}>
        <p className={s.label}>Lorvex webbureau · Alkmaar</p>
        <h2 className={s.heading}>Ook voor je website, webshop of app.</h2>
        <div>
          {services.map(({ icon: Icon, label, slug }) => (
            <Link href={`/diensten/${slug}`} key={slug}><Icon size={22} />{label}<ArrowUpRight size={20} /></Link>
          ))}
        </div>
        <Link href="/diensten" className={s.textLink}>Alle diensten van Lorvex <ArrowRight size={17} /></Link>
      </section>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), faqLd(faq, '/'))} />
    </div>
  );
}
