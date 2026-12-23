#!/usr/bin/env node
// Controleert alle pagina's uit de sitemap van een draaiende build op technische SEO.
// Gebruik: BASE_URL=http://localhost:3000 node scripts/seo-audit.mjs
const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://lorvex.nl';
const errors = [], pages = new Map(), titles = new Map(), descriptions = new Map(), ids = new Set(), refs = [];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (h) => decode(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const attr = (tag, name) => tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) throw new Error('Lege sitemap');

function walk(node, path) {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, path));
  if (!node || typeof node !== 'object') return;
  const keys = Object.keys(node);
  if (node['@id']) { if (keys.length > 1) ids.add(node['@id']); else refs.push([path, node['@id']]); }
  keys.forEach((k) => walk(node[k], path));
}

for (const path of paths) {
  const fail = (m) => errors.push(`${path}: ${m}`);
  const res = await fetch(BASE + path, { redirect: 'manual' });
  if (res.status !== 200) { fail(`status ${res.status} in sitemap`); continue; }
  const html = await res.text();
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] || '');
  const meta = (n) => decode(attr(html.match(new RegExp(`<meta (?:name|property)="${n}"[^>]*>`))?.[0], 'content') || '');
  const description = meta('description');
  if (!title || title.length > 60) fail(`titel ${title.length} tekens: ${title}`);
  if (description.length < 70 || description.length > 155) fail(`description ${description.length} tekens`);
  for (const [map, value, name] of [[titles, title, 'titel'], [descriptions, description, 'description']]) {
    if (map.has(value)) fail(`${name} gelijk aan ${map.get(value)}`); map.set(value, path);
  }
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0], 'href');
  if (canonical?.replace(/\/$/, '') !== (SITE + path).replace(/\/$/, '')) fail(`canonical ${canonical}`);
  if (/noindex/.test(meta('robots'))) fail('noindex in sitemap');
  if (!meta('og:image')) fail('geen og:image');
  const heads = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (heads.filter((h) => h === 1).length !== 1) fail(`${heads.filter((h) => h === 1).length} h1`);
  for (const m of html.matchAll(/<img\s[^>]*>/g)) if (attr(m[0], 'alt') === undefined) fail(`afbeelding zonder alt: ${attr(m[0], 'src')}`);
  const body = text(html);
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]); walk(data, path);
      for (const n of data['@graph'] || []) if (n['@type'] === 'FAQPage') for (const q of n.mainEntity) {
        const squash = (s) => s.replace(/\s+/g, '');
        if (!squash(body).includes(squash(q.acceptedAnswer.text))) fail(`FAQ-antwoord niet zichtbaar: ${q.name}`);
      }
    } catch { fail('JSON-LD ongeldig'); }
  }
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const links = (h) => new Set([...h.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => new URL(decode(m[1]), SITE + path)).filter((u) => u.origin === SITE).map((u) => u.pathname));
  pages.set(path, { all: links(html), main: links(main), body });
}

for (const [path, { all }] of pages) for (const to of all) if (!pages.has(to)) {
  const r = await fetch(BASE + to, { redirect: 'manual' });
  if (r.status >= 300 && r.status < 400 && to !== '/inloggen') errors.push(`${path}: link naar redirect ${to}`);
}
for (const [path, id] of refs) if (!ids.has(id)) errors.push(`${path}: onbekende @id ${id}`);
const inbound = (p) => [...pages].filter(([from, v]) => from !== p && v.main.has(p)).length;
for (const p of pages.keys()) if (p !== '/privacy' && inbound(p) < 1) errors.push(`${p}: geen interne link vanuit de inhoud van een andere pagina`);

// De bedragen in het kostenartikel moeten gelijk zijn aan src/lib/pricing.ts (via /llms.txt, dat eruit wordt gemaakt).
const line = (await (await fetch(`${BASE}/llms.txt`)).text()).split('\n').find((l) => l.startsWith('Lorvex Bestellen kost')) || '';
const amounts = [...new Set(line.match(/€\s[\d.,]*\d/g) || [])].map((a) => a.replace(/\s/g, ' '));
if (amounts.length < 2) errors.push('llms.txt: pakketprijzen niet gevonden');
const cost = pages.get('/kennisbank/wat-kost-een-eigen-bestelsysteem')?.body.replace(/\s/g, ' ') || '';
for (const a of amounts) if (!cost.includes(a)) errors.push(`kostenartikel mist ${a} uit pricing.ts`);

console.log(`${pages.size} pagina's gecontroleerd, ${errors.length} fouten.`);
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
