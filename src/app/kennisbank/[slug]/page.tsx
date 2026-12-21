import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import CtaBand from '@/components/CtaBand';
import { BestellenCard, BestellenCta } from '@/components/bestellen/ArticleCta';
import JsonLd from '@/components/JsonLd';
import { Enter } from '@/components/Enter';
import { ServiceIcon } from '@/components/icons';
import { Reveal } from '@/components/Reveal';
import { getService } from '@/lib/content';
import { formatDate, getArticle, getArticles, relatedArticles } from '@/lib/kennisbank';
import { site, waLink } from '@/lib/site';
import { abs, breadcrumbLd, faqLd, graph, ogImage, ORG_ID, pageMetadata, PERSON_ID } from '@/lib/seo';

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  // Titel + " | Lorvex" mag niet langer zijn dan ~60 tekens; anders zonder merk (of de kortere seoTitle).
  const t = a.seoTitle || a.title;
  return pageMetadata({ title: t, absoluteTitle: t.length + 9 > 60, description: a.description, path: `/kennisbank/${a.slug}`, ogTitle: a.title, kicker: `Kennisbank · ${a.category}`, type: 'article', publishedTime: a.date, modifiedTime: a.updated || a.date });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const service = a.service ? getService(a.service) : undefined;
  const more = relatedArticles(a);
  const horeca = a.category === 'Horeca';
  const url = abs(`/kennisbank/${a.slug}`);
  const ld = graph(
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      dateModified: a.updated || a.date,
      wordCount: a.words,
      keywords: a.keyword,
      articleSection: a.category,
      inLanguage: 'nl-NL',
      mainEntityOfPage: url,
      image: abs(ogImage(a.title, `Kennisbank · ${a.category}`)),
      author: { '@type': 'Person', '@id': PERSON_ID, name: site.owner, url: abs('/over') },
      publisher: { '@id': ORG_ID },
      ...(service ? { about: { '@type': 'Service', name: service.menu, url: abs(`/diensten/${service.slug}`) } } : horeca ? { about: { '@id': abs('/#bestellen') } } : {})
    },
    breadcrumbLd([{ name: 'Kennisbank', path: '/kennisbank' }, { name: a.title, path: `/kennisbank/${a.slug}` }]),
    ...(a.faq.length ? [faqLd(a.faq, `/kennisbank/${a.slug}`)] : [])
  );

  return (
    <>
      <article className="relative pt-[76px]">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[520px] bg-grid" />
        <header className="wrap relative max-w-[1100px] pb-12 pt-[clamp(56px,8vw,120px)]">
          <Enter>
            <nav aria-label="Kruimelpad" className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[.1em] text-muted">
              <Link href="/kennisbank" className="inline-flex items-center gap-1.5 hover:text-ink"><ArrowLeft size={13} /> Kennisbank</Link>
              <span>/</span><span>{a.category}</span>
            </nav>
          </Enter>
          <Enter delay={0.05}><h1 className="display mt-6 text-[clamp(40px,5.4vw,84px)]">{a.title}</h1></Enter>
          <Enter delay={0.12}>
            <p className="lead mt-6 max-w-[60ch]">{a.description}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-muted">
              <Link href="/over#robert" className="font-semibold text-ink hover:underline">{site.owner}</Link><span>·</span>
              {a.updated ? <>Bijgewerkt op <time dateTime={a.updated}>{formatDate(a.updated)}</time></> : <time dateTime={a.date}>{formatDate(a.date)}</time>}<span>·</span><span>{a.minutes} min lezen</span>
            </p>
          </Enter>
        </header>

        <div className="wrap relative grid max-w-[1100px] grid-cols-[minmax(0,1fr)] gap-12 pb-[clamp(80px,10vw,140px)] lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="prose-lorvex" dangerouslySetInnerHTML={{ __html: a.html }} />
          <aside className="hidden lg:block">
            <div className="sticky top-28 grid gap-4">
              {a.headings.length > 2 && (
                <nav aria-label="Inhoud" className="card p-6">
                  <p className="eyebrow mb-4">Inhoud</p>
                  <ol className="grid gap-2.5 text-[14px] leading-snug">
                    {a.headings.map((h) => <li key={h.id}><a href={`#${h.id}`} className="text-muted transition-colors hover:text-ink">{h.text}</a></li>)}
                  </ol>
                </nav>
              )}
              {service && (
                <Link href={`/diensten/${service.slug}`} className="card group block bg-night p-6 text-white">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><ServiceIcon name={service.icon} size={20} /></span>
                  <p className="mt-6 text-[18px] font-semibold leading-snug">{service.menu}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{service.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold">Bekijk dienst <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
                </Link>
              )}
              {horeca && <BestellenCard />}
              <a href={waLink(`Hoi Robert, ik las "${a.title}" en heb een vraag.`)} className="btn-accent w-full"><MessageCircle size={17} /> Stel je vraag</a>
            </div>
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-line bg-white py-[clamp(80px,10vw,140px)]">
          <div className="wrap">
            <p className="eyebrow">Verder lezen</p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {more.map((m) => <Reveal key={m.slug}><ArticleCard a={m} /></Reveal>)}
            </div>
          </div>
        </section>
      )}
      {horeca ? <BestellenCta article={a.title} /> : <CtaBand />}
      <JsonLd data={ld} />
    </>
  );
}
