# Lorvex — website

Website van **Lorvex, webbureau in Alkmaar** (Robert Rocha): Lorvex Orders voor restaurants, websites, webshops, CRM, ERP, web apps, SaaS, apps en AI-automatisering.

Gebouwd met **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS**, **Framer Motion** en **Lenis** (smooth scroll).

## Pagina's

| Route | Inhoud |
|---|---|
| `/` | Lorvex Orders: interactieve besteldemo (lokaal, geen betaling of verzending), Hewitt & Hewitt, kosten, FAQ en andere diensten |
| `/diensten` en `/diensten/[slug]` | 13 dienstpagina's (o.a. website, webshop, online bestellen zonder commissie, CRM, ERP, AI-automatisering), elk met eigen SEO-titel, prijs, FAQ en Service-schema |
| `/projecten` en `/projecten/[slug]` | Hewitt & Hewitt (met cijfers), SG Onderneming, BN Elektra, VeriPasso, Goaltje |
| `/prijzen` | Alle pakketten uit `src/lib/pricing.ts` |
| `/werkgebied` | Alkmaar en de plaatsen in Noord-Holland, één blok per plaats (`src/lib/werkgebied.ts`) |
| `/kennisbank` | Artikelen uit `content/kennisbank/*.md` |
| `/automatisering` | AI-automatisering met de interactieve flow |
| `/over`, `/contact` | Over Robert, contact + aanvraag gratis voorbeeldontwerp (CRM, met WhatsApp als terugvaloptie) |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Automatisch gegenereerd |
| `/og?title=...&kicker=...` | Deelafbeelding (Open Graph) per pagina |

Content (diensten, projecten) staat in `src/lib/content.ts`, prijzen in `src/lib/pricing.ts`, contact- en merkgegevens in `src/lib/site.ts`.
Metadata en structured data lopen via `src/lib/seo.ts` en `src/lib/schema.ts`.

## Lokaal draaien

```bash
npm install
npm run dev
```

## Domein

Zet in Vercel de environment variable `NEXT_PUBLIC_SITE_URL` op je domein (bijv. `https://www.jouwdomein.nl`). Die wordt gebruikt voor canonical-URL's, Open Graph, structured data en de sitemap.

## Bronnen

`design/` bevat de oorspronkelijke Claude Design-bestanden.
