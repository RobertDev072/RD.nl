import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ServicesGrid from '@/components/home/ServicesGrid';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { services } from '@/lib/content';
import { abs, breadcrumbLd, graph, pageMetadata, webPageLd } from '@/lib/seo';

const title = 'Diensten: websites, webshops, CRM, ERP en AI';
const description = 'Diensten van Lorvex, webbureau in Alkmaar: websites, webshops, CRM en ERP op maat, AI-automatisering, apps en SEO.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/diensten', ogTitle: 'Alle diensten van Lorvex', kicker: 'Diensten' });

export default function Diensten() {
  return (
    <>
      <PageHero eyebrow="Diensten" title="Van domein tot *platform*, alles geregeld." intro="Websites, webshops, CRM, ERP, apps en AI-automatisering, met de techniek en vindbaarheid erachter. Eén aanspreekpunt, heldere pakketten, een website vanaf €350." />
      <div className="-mt-16"><ServicesGrid heading={false} /></div>
      <CtaBand />
      <JsonLd data={graph(
        webPageLd({ path: '/diensten', name: title, description, type: 'CollectionPage' }),
        { '@type': 'ItemList', itemListElement: services.filter(s => s.slug !== 'online-bestellen-zonder-commissie').map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.menu, url: abs(`/diensten/${s.slug}`) })) },
        breadcrumbLd([{ name: 'Diensten', path: '/diensten' }])
      )} />
    </>
  );
}
