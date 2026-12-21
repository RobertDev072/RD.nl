import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import TiltCard from '@/components/TiltCard';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import ArticleCard from '@/components/ArticleCard';
import JsonLd from '@/components/JsonLd';
import { ServiceIcon } from '@/components/icons';
import { Reveal, SplitHeading } from '@/components/Reveal';
import { getProject, getService, services, type Service } from '@/lib/content';
import { getArticles } from '@/lib/kennisbank';
import { bestelPrijs, getPlan, priceLine, VAT_NOTE } from '@/lib/pricing';
import { site, waLink } from '@/lib/site';
import { breadcrumbLd, faqLd, graph, pageMetadata, webPageLd } from '@/lib/seo';
import { serviceLd } from '@/lib/schema';

/** Eerste letter klein, behalve bij afkortingen als AI, SEO, CRM, ERP en SaaS. */
const lower = (t: string) => (/^(AI|SEO|SaaS|CRM|ERP)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));

/** Onderwerp dat in het contactformulier wordt voorgeselecteerd. */
const topicFor = (s: Service) =>
  s.slug.startsWith('webshop') ? 'Webshop'
  : s.slug.startsWith('online-bestellen') ? 'Online bestellen'
  : s.slug.startsWith('crm') || s.slug.startsWith('erp') ? 'CRM of ERP'
  : s.slug.startsWith('ai-') ? 'AI-automatisering'
  : ['web-apps', 'saas-ontwikkeling', 'apps-laten-maken'].includes(s.slug) ? 'App of platform'
  : s.slug === 'websites-laten-maken' ? 'Website' : 'Iets anders';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/diensten/${s.slug}`, ogTitle: s.seoTitle, kicker: `Dienst · ${s.title}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/diensten/${s.slug}`;
  const related = s.projects.map(getProject).filter(Boolean);
  const others = services.filter(o => o.slug !== s.slug && o.slug !== 'online-bestellen-zonder-commissie');
  const horeca = s.slug === 'online-bestellen-zonder-commissie';
  const plan = s.plan ? getPlan(s.plan) : undefined;
  const articles = getArticles().filter((a) => a.service === s.slug).slice(0, 3);
  const contactHref = `/contact?onderwerp=${encodeURIComponent(topicFor(s))}#voorbeeldontwerp`;
  const ld = graph(
    webPageLd({ path, name: s.seoTitle, description: s.seoDescription, dateModified: s.updated }),
    serviceLd(s.slug),
    faqLd(s.faq, path),
    breadcrumbLd([{ name: 'Diensten', path: '/diensten' }, { name: s.menu, path }])
  );

  return (
    <>
      <PageHero eyebrow={<><Link href="/diensten" className="hover:text-ink">Diensten</Link> / {s.title}</>} title={s.headline.replace(/(\S+)\.$/, '*$1*.')} intro={s.intro}>
        <div className="flex flex-wrap gap-3">
          <Link href={contactHref} className="btn-accent">Vraag gratis voorbeeldontwerp aan <ArrowRight size={17} /></Link>
          <a href={waLink(`Hoi Robert, ik heb een vraag over: ${s.menu}`)} className="btn-ghost"><MessageCircle size={18} /> Bespreek je project</a>
        </div>
      </PageHero>

      <section className="wrap pb-[clamp(80px,10vw,140px)]" aria-labelledby="kenmerken">
        <h2 id="kenmerken" className="sr-only">{s.menu}: de belangrijkste kenmerken</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.features.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <TiltCard>
                  <div className="card flex h-full min-h-[240px] flex-col p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 font-mono text-[14px] text-accent">0{i + 1}</span>
                    <h3 className="h3 mt-auto pt-8 text-[24px]">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-white py-[clamp(80px,10vw,140px)]">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Wat je krijgt</p>
            <SplitHeading text="Alles erin, *niets* vergeten." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
            <Reveal delay={0.2}>
              {horeca ? (
                <p className="lead mt-6 max-w-[46ch]">{bestelPrijs}</p>
              ) : plan ? (
                <p className="lead mt-6 max-w-[46ch]">Pakket {plan.name}: <b className="font-semibold text-ink">{priceLine(plan)}</b>. Hosting, onderhoud en support zitten in één vast maandbedrag. {VAT_NOTE}</p>
              ) : (
                <p className="lead mt-6 max-w-[46ch]">Je krijgt vooraf een vaste prijs. Hosting, onderhoud en support regelen we in één vast maandbedrag, zodat je nergens zelf naar om hoeft te kijken.</p>
              )}
              <Link href={horeca ? '/#prijs' : plan ? `/prijzen#${plan.slug}` : '/prijzen'} className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{horeca ? 'Bekijk Lorvex Bestellen' : 'Bekijk alle prijzen'} <ArrowRight size={15} /></Link>
            </Reveal>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {s.includes.map((x, i) => (
              <li key={x}>
                <Reveal delay={i * 0.05}>
                  <span className="flex items-center gap-3 rounded-2xl border border-line bg-canvas px-5 py-4 text-[16px] font-medium">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-white"><Check size={15} strokeWidth={3} /></span>{x}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.body && (
        <section className="wrap grid gap-12 py-[clamp(80px,10vw,140px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Meer weten</p>
            <SplitHeading text={`Alles over ${lower(s.menu)}.`} className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
          </div>
          <div className="grid gap-12">
            {s.body.map((b) => (
              <Reveal key={b.h}>
                <h2 className="h3 text-[clamp(26px,2.4vw,36px)]">{b.h}</h2>
                {b.p.map((t) => <p key={t.slice(0, 24)} className="mt-4 text-[17px] leading-[1.7] text-muted">{t}</p>)}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="wrap py-[clamp(80px,10vw,140px)]">
          <p className="eyebrow">Gerelateerd werk</p>
          <SplitHeading text="Zo ziet het eruit in de *praktijk*." className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {related.map((p) => <Reveal key={p!.slug}><ProjectCard p={p!} /></Reveal>)}
          </div>
        </section>
      )}

      <section className="wrap grid gap-12 py-[clamp(80px,10vw,140px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="eyebrow">Vragen</p>
          <SplitHeading text={`Over ${lower(s.title)}.`} className="h2 mt-4 text-[clamp(38px,4.4vw,72px)]" />
          <Reveal delay={0.2}>
            <p className="mt-6 flex items-start gap-2.5 text-[15px] leading-relaxed text-muted">
              <MapPin size={17} className="mt-0.5 shrink-0" />
              <span>Lorvex werkt vanuit {site.city} voor ondernemers in {site.areas.slice(1, 7).join(', ')} en de rest van {site.region}. <Link href="/werkgebied" className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Bekijk het werkgebied</Link>.</span>
            </p>
          </Reveal>
        </div>
        <Faq items={s.faq} />
      </section>

      {articles.length > 0 && (
        <section className="wrap pb-[clamp(80px,10vw,140px)]">
          <p className="eyebrow mb-8">Verder lezen in de kennisbank</p>
          <div className="grid gap-4 md:grid-cols-3">
            {articles.map((a) => <Reveal key={a.slug}><ArticleCard a={a} /></Reveal>)}
          </div>
        </section>
      )}

      <section className="wrap pb-[clamp(80px,10vw,140px)]">
        <p className="eyebrow mb-6">Andere diensten</p>
        <ul className="flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/diensten/${o.slug}`} className="group inline-flex items-center gap-3 rounded-full border border-line bg-white py-2 pl-2 pr-5 text-[15px] font-medium transition-all hover:-translate-y-0.5 hover:border-ink">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-50 text-accent"><ServiceIcon name={o.icon} size={17} /></span>{o.menu}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
      <JsonLd data={ld} />
    </>
  );
}
