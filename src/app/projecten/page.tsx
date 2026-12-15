import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import CtaBand from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { projects } from '@/lib/content';
import { abs, breadcrumbLd, graph, pageMetadata, webPageLd } from '@/lib/seo';

const title = 'Projecten: websites, webshops en software';
const description = 'Werk van Lorvex, webbureau in Alkmaar: bestelplatform Hewitt & Hewitt (€834 omzet in 3 dagen, 0% commissie), websites voor SG Onderneming en BN Elektra.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/projecten', ogTitle: 'Gebouwd en live', kicker: 'Projecten' });

export default function Projecten() {
  return (
    <>
      <PageHero eyebrow="Projecten" title="Gebouwd en *live*." intro="Websites, webshops, bestelplatforms en SaaS die live staan en elke dag werken voor hun eigenaar. Met echte cijfers waar de klant die deelt." />
      <section className="wrap -mt-8 grid gap-x-10 gap-y-20 pb-[clamp(80px,10vw,150px)] md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.12} className={i % 2 ? 'md:mt-24' : ''}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </section>
      <CtaBand title="Jouw project hier?" />
      <JsonLd data={graph(
        webPageLd({ path: '/projecten', name: title, description, type: 'CollectionPage' }),
        { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(`/projecten/${p.slug}`) })) },
        breadcrumbLd([{ name: 'Projecten', path: '/projecten' }])
      )} />
    </>
  );
}
