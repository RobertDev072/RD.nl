import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { BrowserFrame, ScreenCard } from '@/components/Frames';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { Enter, HeroTitle } from '@/components/Enter';
import { Reveal } from '@/components/Reveal';
import { ServiceIcon } from '@/components/icons';
import { getProject, getService, projects } from '@/lib/content';
import { abs, breadcrumbLd, graph, ORG_ID, pageMetadata, webPageLd } from '@/lib/seo';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.summary, path: `/projecten/${p.slug}`, ogTitle: p.name, kicker: `Project · ${p.type}` });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const host = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const path = `/projecten/${p.slug}`;
  const ld = graph(
    webPageLd({ path, name: p.seoTitle, description: p.summary, dateModified: p.updated }),
    {
      '@type': 'CreativeWork',
      '@id': `${abs(path)}#project`,
      name: `${p.name} (${p.type})`,
      description: p.summary,
      url: abs(path),
      creator: { '@id': ORG_ID },
      about: { '@type': 'WebSite', name: p.name, url: p.url },
      keywords: [p.type, p.sector, ...p.services.map((s) => getService(s)?.menu).filter(Boolean)].join(', ')
    },
    breadcrumbLd([{ name: 'Projecten', path: '/projecten' }, { name: p.name, path }])
  );

  return (
    <>
      <section className="relative overflow-hidden pt-[76px]">
        <div aria-hidden className="absolute inset-0 bg-grid" />
        <div aria-hidden className="absolute -top-40 right-[-10%] h-[80vh] w-[80vh] rounded-full blur-[140px]" style={{ background: `${p.accent}40` }} />
        <div className="wrap relative pt-[clamp(48px,8vw,110px)]">
          <Enter><Link href="/projecten" className="inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink"><ArrowLeft size={15} /> Alle projecten</Link></Enter>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <div>
              <Enter><p className="eyebrow">{p.type} · {p.sector}{p.role ? ` · ${p.role}` : ''}</p></Enter>
              <HeroTitle text={p.name} className="display mt-4 text-[clamp(56px,9vw,160px)]" />
              <Enter delay={0.15}><p className="mt-4 inline-flex items-center gap-2 text-[15px] text-muted"><MapPin size={16} /> {p.location}</p></Enter>
            </div>
            <Enter delay={0.2}><a href={p.url} target="_blank" rel="noopener" className="btn-primary">Bekijk live: {host} <ArrowUpRight size={17} /></a></Enter>
          </div>
          <Enter delay={0.25} className="relative mt-14">
            <BrowserFrame src={p.desktop} alt={`${p.name}, ${p.type.toLowerCase()} gebouwd door Lorvex, op desktop`} url={host} priority />
            <div className="absolute -bottom-10 right-[5%] w-[17%] min-w-[110px]"><ScreenCard src={p.mobile} alt={`${p.name} op mobiel`} priority /></div>
          </Enter>
        </div>
      </section>

      {p.results && (
        <section className="relative mt-24 bg-night py-[clamp(56px,7vw,96px)] text-white">
          <div className="wrap">
            <h2 className="eyebrow text-white/60">Resultaat</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {p.results.map((r) => (
                <li key={r.label} className="rounded-3xl bg-white/[.07] p-6 ring-1 ring-white/10">
                  <p className="text-[clamp(30px,3.4vw,46px)] font-semibold tracking-tight">{r.value}</p>
                  <p className="mt-1 text-[14px] text-white/70">{r.label}</p>
                </li>
              ))}
            </ul>
            {p.resultsNote && <p className="mt-4 text-[12.5px] text-white/60">{p.resultsNote}</p>}
          </div>
        </section>
      )}

      <section className="wrap grid gap-14 py-[clamp(96px,12vw,170px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="eyebrow">Het doel</h2>
          <Reveal><p className="h3 mt-5 text-[clamp(28px,3vw,46px)] leading-[1.12]">{p.goal}</p></Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-5">
              {p.story.map((t) => <p key={t.slice(0, 30)} className="text-[17px] leading-[1.7] text-muted">{t}</p>)}
            </div>
          </Reveal>
        </div>
        <div>
          <h2 className="eyebrow">Wat Lorvex heeft gebouwd</h2>
          <ul className="mt-6 grid gap-3">
            {p.built.map((b, i) => (
              <li key={b}>
                <Reveal delay={i * 0.06}>
                  <span className="card flex items-center gap-4 rounded-2xl px-5 py-4 text-[16.5px] font-medium">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ background: '#0A0A0A' }}><Check size={16} strokeWidth={3} /></span>{b}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-2">
            {p.services.map(getService).filter(Boolean).map((s) => (
              <Link key={s!.slug} href={s!.slug === 'online-bestellen-zonder-commissie' ? '/' : `/diensten/${s!.slug}`} className="chip hover:border-ink"><ServiceIcon name={s!.icon} size={15} className="text-accent" />{s!.menu}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <Link href={`/projecten/${next.slug}`} className="wrap group flex flex-wrap items-center justify-between gap-6 py-16">
          <span>
            <span className="eyebrow">Volgend project</span>
            <span className="h2 mt-3 block transition-colors group-hover:text-accent">{next.name}</span>
          </span>
          <span className="grid h-20 w-20 place-items-center rounded-full border border-line transition-all duration-500 group-hover:translate-x-2 group-hover:border-ink group-hover:bg-ink group-hover:text-white"><ArrowRight size={28} /></span>
        </Link>
      </section>
      <CtaBand title="Ook zo’n project?" />
      <JsonLd data={ld} />
    </>
  );
}
