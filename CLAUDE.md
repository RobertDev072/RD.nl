# Lorvex verkoopsite

Dit is de verkoopsite van Lorvex op [lorvex.nl](https://lorvex.nl). Website en interactieve eigenaarsdemo worden vanaf `main` op Vercel gepubliceerd. De [centrale Lorvex-overdracht](https://github.com/RobertDev072/lorvex-bestellen/blob/feature/lorvex-saas/CLAUDE.md) bevat de strategie, pakketprijzen, gebouwde onderdelen, beveiliging en livegang van Lorvex Bestellen.

- `src/app/page.tsx` bevat de horeca-homepage, proefmaand, klantverhaal en pakketpresentatie. Hergebruik het bestaande Lorvex-logo, de film en iconen.
- `src/lib/pricing.ts` bevat de pakketprijzen en inbegrepen diensten. Lorvex Bestellen kost sinds 23 december 2026 € 29 (Basic) of € 49 (Pro) per maand, zonder inrichtingskosten en met 12 maanden looptijd na de proefmaand. Een spaarprogramma voor gasten bestaat nog niet; beloof het nergens. `src/components/bestellen/Calculator.tsx` vergelijkt alleen de orders die naar direct bestellen overstappen. Thuisbezorgd blijft een kanaal voor bereik.
- `src/components/bestellen/Kitchen.tsx` is de interactieve oefening met fictieve orders en betalingen. De echte bestel- en beheersoftware zit in de [SaaS-repository](https://github.com/RobertDev072/lorvex-bestellen).
- De knop **Inloggen** gaat rechtstreeks naar het portaal. `next.config.mjs` leest `LORVEX_BESTELLEN_URL` tijdens de build en stuurt ook `/inloggen` door. Een wijziging vraagt dus een nieuwe uitrol. Zonder geldige waarde toont `src/app/inloggen/page.tsx` de contactoptie.
- Horeca-artikelen (`category: Horeca`) krijgen automatisch de oproep uit `src/components/bestellen/ArticleCta.tsx`. Een kop `## Veelgestelde vragen` met `###`-vragen wordt ook FAQ-data. Draai `npm run check:seo` en `npm run check:links` op een lokale build.

## Campagne voor vaste gasten

De homepage opent met de getekende afhaaltas en een reclame van 20 seconden. De productfilm van 16 seconden staat bij de eigenaarsdemo. Beide spelers staan in `src/components/bestellen/Showcase.tsx` en laden de gekozen video pas na een klik. Het beeldmerk in de navigatie volgt dezelfde beweging als de reclame. Houd rekening met de voorkeur voor minder beweging.

De [animatiebron en instructies](design/spot/README.md) staan in deze repository. De menukaart in de reclame is een illustratie. De echte klantbeelden staan bij Hewitt & Hewitt. De pagina over [een eigen bestelsite naast Thuisbezorgd](content/kennisbank/eigen-bestelsite-naast-thuisbezorgd.md) bevat een rekenvoorbeeld. Controleer het bij prijswijzigingen samen met de calculator. De pakketgegevens in de HTML en JSON-LD komen uit `src/lib/pricing.ts`.
