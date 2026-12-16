# SEO-logboek Lorvex

Nieuwste bovenaan. De SEO-agent voegt hier elke week een entry toe.

## 2026-12-16 · Telefoon en WhatsApp gesplitst, vermeldingen (branch `fix/telefoon-whatsapp-vermeldingen`)

- Bellen: 06 41227451 (tel:+31641227451), ook in alle structured data. WhatsApp: 06 28669488 (wa.me/31628669488), alleen voor
  WhatsApp-knoppen. Vaste labels "Bel 06 41227451" en "WhatsApp 06 28669488" (`CALL_LABEL`, `WA_LABEL` in `site.ts`).
- Gecontroleerd op alle 38 sitemap-URL's + 404: 0 tel:-links naar 06 28669488, 0 wa.me-links naar 06 41227451.
- areaServed in structured data: Alkmaar, Heiloo, Heerhugowaard, Langedijk, Bergen, Castricum + Noord-Holland (`coreAreas`).
- `seo/vermeldingen-teksten.md`: teksten voor Trustoo, Werkspot, Sortlist, Bing Places, Apple Business Connect, LinkedIn en Facebook.

## 2026-12-16 · Interne concurrentie en Heerhugowaard (branch `seo/interne-links-alkmaar-heerhugowaard`)

- Nulmeting Search Console (28 dagen): "website laten maken alkmaar" 422 vertoningen, positie ~90; Google koppelde de
  term vooral aan /kennisbank/website-laten-maken-alkmaar (561 vertoningen) in plaats van aan de dienstpagina (80).
- Kennisbankartikel omgezet naar keuzehulp: titel "Webbouwer kiezen in Alkmaar: 7 tips…", zoekwoord "webbouwer kiezen
  alkmaar". Het linkt al in de intro en aan het eind naar /diensten/websites-laten-maken met de anker "website laten maken
  in Alkmaar". URL ongewijzigd, zodat bestaande vertoningen blijven. Hoofdzoekwoord blijft bij de dienstpagina.
- Heerhugowaard-artikel (positie ~45): sectie "Voorbeeld uit de buurt: BN Elektra" met link naar de case en de live site,
  extra link naar de dienstpagina in de intro, slot met link naar het gratis voorbeeldontwerp.
- Volgende meting half januari: gaat de dienstpagina de vertoningen op "website laten maken alkmaar" overnemen?

## 2026-12-16 · SEO- en GEO-optimalisatie (branch `seo/vindbaarheid-alkmaar-geo`)

- Live gecontroleerd (15-12): robots.txt en sitemap 200; www → lorvex.nl met 308; Google Bedrijfsprofiel "Lorvex",
  categorie Webdesign, 5,0 uit 1 review. Google-zoekopdracht "Lorvex" toont naast ons ook lorvex.com (visaas), lorvex.app
  en een forexpartij: entiteit moet duidelijk "Lorvex, webbureau in Alkmaar" zijn.
- Gevonden en opgelost:
  - FAQ-antwoorden stonden niet in de HTML (alleen het eerste); nu altijd in de HTML, klopt met FAQPage-schema.
  - Subpagina's misten og:image, og:locale en og:site_name (Next.js vervangt het openGraph-object). Nu per pagina een eigen deelafbeelding via `/og`.
  - /prijzen had "| Lorvex | Lorvex" in de titel. Opgelost.
  - Sitemap gaf elke pagina de builddatum als lastmod; nu echte wijzigingsdatums.
  - `formatDetection: { telephone: true }` zette juist `telephone=no`; verwijderd.
  - Hele pagina startte onzichtbaar tot JavaScript laadde (template + framer-motion): LCP op mobiel (realistische throttling)
    van 6,7 s naar 2,1 s op home en van 5,0 s naar 1,7 s op dienstpagina's.
- Nieuw: dienstpagina's webshop, online bestellen zonder commissie, CRM op maat, ERP op maat; /werkgebied; /llms.txt;
  4 nieuwe kennisbankartikelen en "Wat kost een website laten maken in 2027?" bijgewerkt; uitgebreide cases met Hewitt & Hewitt-cijfers.
- Structured data: Organization (sameAs, disambiguatingDescription), ProfessionalService met makesOffer en prijzen, Service per
  dienst, FAQPage, BreadcrumbList, WebPage, BlogPosting, CreativeWork. Lokale check: 38 pagina's zonder fouten.
- Adviezen voor Robert:
  1. Supabase-project lorvex-os staat op gepauzeerd: het contactformulier kan in productie niets opslaan. Het formulier biedt nu
     WhatsApp als terugvaloptie, maar zet het project weer aan (Supabase → Restore) of laat het weten.
  2. Vraag Hewitt & Hewitt, SG Onderneming en BN Elektra om een Google-review (nu 1 review).
  3. Zet in het Google Bedrijfsprofiel dezelfde kernzin, diensten en openingstijden als op de site, en stel als servicegebied dezelfde plaatsen in als op /werkgebied.

## 2026-11-11 · Week 1

- Gezondheid: homepage, `/sitemap.xml` en `/robots.txt` op de Vercel-URL geven 200; sitemap bevat alle kennisbankartikelen.
  lorvex.nl staat volgens Vercel goed ingesteld (nameservers Vercel, A-records 64.29.17.1 en 64.29.17.65, geen conflicten).
- PageSpeed: niet gemeten. De Google PageSpeed-API en lorvex.nl waren vanuit de agentomgeving niet bereikbaar (netwerkbeperking).
  Volgende run opnieuw proberen, of handmatig via pagespeed.web.dev.
- Posities (indicatie via webzoeken, niet Google NL): lorvex.nl niet gevonden in de eerste resultaten voor website laten maken alkmaar,
  webdesign alkmaar, website maker alkmaar, ai automatisering, ai development en ai oplossingen mkb. Verwacht: de site en het domein zijn net nieuw.
  Lokale zoekresultaten worden gedomineerd door Trustoo, Sortlist en Semrush Agencies.
- Gepubliceerd: [Website laten maken in Heerhugowaard: waar let je op?](/kennisbank/website-laten-maken-heerhugowaard) (965 woorden).
- Deploy van main geslaagd (Vercel, READY); artikel live met status 200. IndexNow-ping niet gelukt: api.indexnow.org is vanuit de
  agentomgeving geblokkeerd. Google vindt het artikel via de sitemap.
- Verbeterd: interne link vanuit het artikel over website laten maken in Alkmaar naar het nieuwe Heerhugowaard-artikel.
- Adviezen voor Robert:
  1. Google Search Console koppelen voor lorvex.nl en de sitemap indienen, zodat we echte posities zien.
  2. Lorvex gratis aanmelden op Trustoo en Sortlist (die staan bovenaan bij webdesign Alkmaar) en klanten vragen daar een review te plaatsen.
  3. Na elke afgeronde klus om een Google-review vragen via de reviewlink in de footer.

## 2026-11-09 · Start

- Rebrand naar Lorvex, domein lorvex.nl gekoppeld in Vercel (DNS bij de registrar nog niet actief bij SIDN op 9 nov).
- Technische SEO: Organization-, LocalBusiness-, WebSite-, Service-, FAQ-, BlogPosting- en Breadcrumb-structured data; sitemap met
  kennisbank; manifest; Open Graph-afbeelding; canonical per pagina.
- Nieuwe pagina's: AI-development, AI-oplossingen, uitgebreide teksten op website laten maken, SEO en AI-automatisering; Over Lorvex
  met bedrijfsgegevens; kennisbank met 4 artikelen.
- Adviezen voor Robert:
  1. Google Search Console koppelen (DNS TXT-record) en de sitemap indienen.
  2. Google Bedrijfsprofiel aanmaken voor Lorvex in Alkmaar en na elke klus om een review vragen.
  3. Op de sites van klanten (SG Onderneming, BN Elektra, VeriPasso, Goaltje) een link "Website door Lorvex" in de footer zetten.
