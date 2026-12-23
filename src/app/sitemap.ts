import type { MetadataRoute } from 'next';
import { projects, services } from '@/lib/content';
import { getArticles } from '@/lib/kennisbank';
import { PRIVACY_UPDATED } from '@/lib/legal';
import { site } from '@/lib/site';

// lastmod = de datum waarop de inhoud echt veranderde (niet de builddatum), anders negeert Google hem.
// Pas de datum hier aan als je een vaste pagina inhoudelijk wijzigt.
const PAGES: [path: string, updated: string, priority: number, freq: MetadataRoute.Sitemap[number]['changeFrequency']][] = [
  ['/', '2026-12-23', 1, 'weekly'],
  ['/webbureau', '2026-12-17', 0.9, 'monthly'],
  ['/diensten', '2026-12-15', 0.9, 'monthly'],
  ['/prijzen', '2026-12-17', 0.9, 'monthly'],
  ['/projecten', '2026-12-15', 0.8, 'monthly'],
  ['/werkgebied', '2026-12-15', 0.8, 'monthly'],
  ['/automatisering', '2026-12-15', 0.7, 'monthly'],
  ['/website-check', '2026-12-15', 0.7, 'monthly'],
  ['/over', '2026-12-15', 0.7, 'monthly'],
  ['/contact', '2026-12-15', 0.7, 'yearly'],
  ['/privacy', PRIVACY_UPDATED, 0.2, 'yearly']
];

const at = (d: string) => new Date(`${d}T12:00:00+01:00`);

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();
  const latestArticle = articles.map((a) => a.updated || a.date).sort().at(-1) ?? '2026-12-15';
  return [
    ...PAGES.map(([path, updated, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: at(updated), changeFrequency, priority })),
    { url: `${site.url}/kennisbank`, lastModified: at(latestArticle), changeFrequency: 'weekly' as const, priority: 0.8 },
    ...services.filter(s => s.slug !== 'online-bestellen-zonder-commissie').map((s) => ({ url: `${site.url}/diensten/${s.slug}`, lastModified: at(s.updated), changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...articles.map((a) => ({ url: `${site.url}/kennisbank/${a.slug}`, lastModified: at(a.updated || a.date), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${site.url}/projecten/${p.slug}`, lastModified: at(p.updated), changeFrequency: 'yearly' as const, priority: 0.6 }))
  ];
}
