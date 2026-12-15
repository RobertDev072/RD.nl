import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Alle zoekmachines en AI-crawlers (Googlebot, Bingbot, GPTBot, OAI-SearchBot, PerplexityBot,
// ClaudeBot, Google-Extended) mogen de publieke site lezen. Alleen beheer, API en de
// persoonlijke voorbeeldontwerpen (/voor/) blijven buiten de index.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/voor/', '/api/'] }], sitemap: `${site.url}/sitemap.xml` };
}
