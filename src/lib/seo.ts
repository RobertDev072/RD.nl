import type { Metadata } from 'next';
import { site } from './site';

// Eén plek voor metadata en structured data, zodat elke pagina dezelfde complete set krijgt:
// canonical, Open Graph (met eigen deelafbeelding), Twitter card en schema.org JSON-LD.
// Let op: Next.js vervangt een openGraph-object van een bovenliggende layout volledig,
// daarom bouwen we hier per pagina het hele object op.

export const ORG_ID = `${site.url}/#organization`;
export const BUSINESS_ID = `${site.url}/#localbusiness`;
export const WEBSITE_ID = `${site.url}/#website`;
export const PERSON_ID = `${site.url}/over#robert`;

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${site.url}${path.startsWith('/') ? path : `/${path}`}`);

/** Dynamische deelafbeelding (1200x630) uit src/app/og/route.tsx. */
export function ogImage(title: string, kicker?: string) {
  const q = new URLSearchParams({ title });
  if (kicker) q.set('kicker', kicker);
  return `/og?${q.toString()}`;
}

type PageMeta = {
  /** Titel zonder merk; de layout voegt " | Lorvex" toe. Met absoluteTitle wordt hij letterlijk gebruikt. */
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  /** Korte titel voor de deelafbeelding (standaard: title). */
  ogTitle?: string;
  /** Klein label boven de titel op de deelafbeelding, bijv. "Dienst" of "Kennisbank". */
  kicker?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

export function pageMetadata(p: PageMeta): Metadata {
  const fullTitle = p.absoluteTitle ? p.title : `${p.title} | Lorvex`;
  const image = ogImage(p.ogTitle || p.title, p.kicker);
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      type: p.type || 'website',
      locale: 'nl_NL',
      siteName: 'Lorvex',
      url: abs(p.path),
      title: fullTitle,
      description: p.description,
      images: [{ url: image, width: 1200, height: 630, alt: p.ogTitle || p.title }],
      ...(p.type === 'article' ? { publishedTime: p.publishedTime, modifiedTime: p.modifiedTime, authors: [`${site.url}/over`] } : {})
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: p.description, images: [image] },
    ...(p.noindex ? { robots: { index: false, follow: true } } : {})
  };
}

// ---------- JSON-LD bouwstenen ----------

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) }))
});

export const faqLd = (items: { q: string; a: string }[], path?: string) => ({
  '@type': 'FAQPage',
  ...(path ? { '@id': `${abs(path)}#faq` } : {}),
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});

export const webPageLd = (p: { path: string; name: string; description: string; type?: string; dateModified?: string }) => ({
  '@type': p.type || 'WebPage',
  '@id': `${abs(p.path)}#webpage`,
  url: abs(p.path),
  name: p.name,
  description: p.description,
  inLanguage: 'nl-NL',
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': BUSINESS_ID },
  ...(p.dateModified ? { dateModified: p.dateModified } : {})
});

/** Plaatsen als schema.org-objecten, plus provincie en land. */
export const areaServedLd = () => [
  ...site.areas.map((a) => ({ '@type': 'City', name: a })),
  { '@type': 'AdministrativeArea', name: 'Noord-Holland' },
  { '@type': 'Country', name: 'Nederland' }
];
