import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ArticleCard from '@/components/ArticleCard';
import CtaBand from '@/components/CtaBand';
import { Reveal } from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { getArticles } from '@/lib/kennisbank';
import { site } from '@/lib/site';
import { breadcrumbLd, graph, ORG_ID, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Kennisbank: horeca, websites, SEO en AI',
  description: 'Praktische uitleg van Lorvex uit Alkmaar: online bestellen in de horeca, kosten van een website of webshop, lokaal gevonden worden en AI.',
  path: '/kennisbank',
  ogTitle: 'Eerlijke uitleg, zonder jargon',
  kicker: 'Kennisbank'
});

export default function Kennisbank() {
  const articles = getArticles();
  const ld = graph(
    {
      '@type': 'Blog',
      '@id': `${site.url}/kennisbank#blog`,
      name: 'Lorvex Kennisbank',
      url: `${site.url}/kennisbank`,
      inLanguage: 'nl-NL',
      publisher: { '@id': ORG_ID },
      blogPost: articles.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `${site.url}/kennisbank/${a.slug}`, datePublished: a.date, ...(a.updated ? { dateModified: a.updated } : {}) }))
    },
    breadcrumbLd([{ name: 'Kennisbank', path: '/kennisbank' }])
  );
  return (
    <>
      <PageHero eyebrow="Kennisbank" title="Slimmer online *ondernemen*." intro="Eerlijke uitleg over online bestellen in de horeca, websites, vindbaarheid in Google en AI-automatisering. Geschreven voor ondernemers, zonder vakjargon." />
      <section className="wrap -mt-6 grid gap-4 pb-[clamp(80px,10vw,150px)] md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={a.slug} delay={(i % 3) * 0.08} className={i === 0 ? 'md:col-span-2' : ''}>
            <ArticleCard a={a} big={i === 0} />
          </Reveal>
        ))}
      </section>
      <CtaBand title="Liever direct een antwoord?" text="Bel of app ons met je vraag. Je krijgt snel en eerlijk antwoord, zonder verkooppraatje." />
      <JsonLd data={ld} />
    </>
  );
}
