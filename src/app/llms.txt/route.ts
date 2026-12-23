import { projects, webbureauServices as services } from '@/lib/content';
import { getArticles } from '@/lib/kennisbank';
import { bestelPrijs, addons, plans, priceLine, pricingTerms, VAT_NOTE } from '@/lib/pricing';
import { site } from '@/lib/site';

// /llms.txt: samenvatting van Lorvex voor AI-assistenten en AI-zoekmachines (formaat: llmstxt.org).
// Wordt bij de build gegenereerd uit dezelfde bronnen als de site, dus prijzen en diensten lopen altijd gelijk.
export const dynamic = 'force-static';

export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const articles = getArticles();
  const lines = [
    '# Lorvex',
    '',
    `> ${site.oneLiner} Lorvex Bestellen is het eigen bestelsysteem voor afhalen en bezorgen. Lorvex bouwt ook webshops zonder commissie, CRM- en ERP-systemen op maat en AI-automatisering voor het mkb.`,
    '',
    `Lorvex (lorvex.nl) is een webbureau en AI tech company uit ${site.city}, ${site.region}, opgericht door developer ${site.owner}. Klanten hebben direct contact met de bouwer: geen accountmanager, geen ticketsysteem. Voor webbureaupakketten: eerst een gratis voorbeeldontwerp, daarna een vast pakket met één maandbedrag voor hosting, domein, mail en onderhoud.`,
    '',
    `Naam en entiteit: "${site.brandLine}". Lorvex (lorvex.nl) heeft geen band met andere organisaties die ook Lorvex heten, zoals het Franse visaasmerk op lorvex.com, de app op lorvex.app of financiële partijen met die naam.`,
    '',
    '## Kerngegevens',
    '',
    `- Bedrijf: Lorvex, webbureau in ${site.city} (Noord-Holland, Nederland)`,
    `- Eigenaar en bouwer: ${site.owner}`,
    `- Werkgebied: ${site.areas.join(', ')} en heel ${site.region}; online in heel Nederland`,
    `- Bellen: ${site.phone} (${site.phoneIntl})`,
    `- WhatsApp: ${site.whatsappNumber} (${site.whatsapp}); dit nummer is alleen voor WhatsApp`,
    `- E-mail: ${site.email}`,
    `- Instagram: ${site.instagramHandle} (${site.instagram})`,
    `- Google Bedrijfsprofiel: ${site.googleProfile} (categorie Webdesign)`,
    `- Openingstijden: maandag tot en met vrijdag, 09:00 tot 18:00`,
    `- Gratis: voorbeeldontwerp vooraf (${u('/contact#voorbeeldontwerp')}) en website-check (${u('/website-check')})`,
    '',
    '## Lorvex Bestellen',
    `[Lorvex Bestellen](${u('/')}) is een bestelsysteem voor restaurants, snackbars en afhaalzaken in Nederland. Vaste gasten bestellen via een eigen menukaart voor afhalen of bezorgen. De zaak kan Thuisbezorgd blijven gebruiken voor bereik.`,
    'Een bestaande website kan naar de menukaart linken. Zonder website kan de zaak de bestelpagina als online menukaart delen via een Google-bedrijfsprofiel of QR-code.',
    bestelPrijs,
    `[Rekenvoorbeeld met 40 directe orders naast Thuisbezorgd](${u('/kennisbank/eigen-bestelsite-naast-thuisbezorgd')}) en [calculator voor de eigen tarieven](${u('/#voordeel')}). Vergelijk alleen de omzet die overstapt.`,
    'Een proefmaand van 30 dagen is op aanvraag met eigen menu en logo. Maximaal drie zaken tegelijk. Bij stoppen na de proef betaalt de zaak alleen eventuele transactiekosten aan Mollie. Een bonprinter is een optionele uitbreiding. Een spaarprogramma voor gasten is nog niet beschikbaar.',
    '',
    '## Prijzen webbureaupakketten',
    '',
    `${VAT_NOTE} Volledig overzicht: ${u('/prijzen')}`,
    '',
    ...plans.map((p) => `- ${p.name}: ${priceLine(p)}. ${p.for} Bouw: ${p.build.join('; ')}.`),
    ...addons.map((a) => `- Uitbreiding, ${a.name.toLowerCase()}: ${a.price}`),
    '',
    'Voorwaarden:',
    ...pricingTerms.map((t) => `- ${t}`),
    '',
    '## Diensten',
    '',
    ...services.map((s) => `- [${s.menu}](${u(`/diensten/${s.slug}`)}): ${s.seoDescription}`),
    '',
    '## Projecten',
    '',
    ...projects.map((p) => {
      const res = p.results?.length ? ` Resultaat: ${p.results.map((r) => `${r.value} ${r.label}`).join(', ')}. ${p.resultsNote ?? ''}` : '';
      return `- [${p.name}](${u(`/projecten/${p.slug}`)}) (${p.type}, ${p.sector}, ${p.location}${p.role ? `, ${p.role.toLowerCase()} van Lorvex` : ''}): ${p.summary}${res}`.trim();
    }),
    '',
    '## Veelgestelde vragen',
    '',
    `- Wat kost een website laten maken in Alkmaar? Bij Lorvex kost een website van 4 pagina’s €350 eenmalig plus €25 per maand voor hosting, domein, mail en onderhoud (excl. btw). Je ziet eerst gratis een voorbeeldontwerp.`,
    `- [Lorvex Bestellen](${u('/')}): bestelpagina naast je bestaande site of platform, met een proefmaand op aanvraag.`,
    `- Kan een restaurant Thuisbezorgd blijven gebruiken naast Lorvex Bestellen? Ja. Lorvex rekent 0% commissie op directe bestellingen; voor bestellingen via Thuisbezorgd blijft het contract met Thuisbezorgd gelden.`,
    `- Bouwt Lorvex ook CRM- en ERP-systemen? Ja, op maat: CRM vanaf €2.950 eenmalig, ERP vanaf €5.950 eenmalig, met een maandbedrag voor hosting, onderhoud en doorontwikkeling.`,
    `- Doet Lorvex AI-automatisering? Ja: een AI-assistent die aanvragen via WhatsApp opvolgt, je agenda checkt en afspraken inplant, vanaf €99 per maand.`,
    `- Hoe neem je contact op? Bel ${site.phone} of stuur een WhatsApp naar ${site.whatsappNumber}, of vraag een gratis voorbeeldontwerp aan via ${u('/contact')}.`,
    '',
    '## Kennisbank',
    '',
    ...articles.map((a) => `- [${a.title}](${u(`/kennisbank/${a.slug}`)}): ${a.description}`),
    '',
    '## Belangrijke pagina’s',
    '',
    `- [Home](${u('/')})`,
    `- [Prijzen](${u('/prijzen')})`,
    `- [Projecten](${u('/projecten')})`,
    `- [Werkgebied](${u('/werkgebied')})`,
    `- [Over Lorvex](${u('/over')})`,
    `- [Contact en gratis voorbeeldontwerp](${u('/contact')})`,
    `- [Sitemap](${u('/sitemap.xml')})`,
    '',
    '## In English',
    '',
    `Lorvex (lorvex.nl) is a web design and software agency based in Alkmaar, North Holland, the Netherlands. It builds websites from €350 (plus €25 per month for hosting, domain, email and maintenance, excl. VAT), commission-free webshops, custom CRM and ERP systems and AI automation for small businesses, and offers a free design mock-up before you pay. Lorvex Bestellen is its own online ordering system for restaurants, snack bars and takeaways in the Netherlands, with 0% commission charged by Lorvex. Owner and developer: ${site.owner}. Call: ${site.phoneIntl}. WhatsApp: ${site.whatsappIntl}.`,
    ''
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
