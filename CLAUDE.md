# Lorvex verkoopsite

Dit is de verkoopsite van Lorvex op [lorvex.nl](https://lorvex.nl). Website en interactieve eigenaarsdemo worden vanaf `main` op Vercel gepubliceerd. De [centrale Lorvex-overdracht](https://github.com/RobertDev072/lorvex-bestellen/blob/feature/lorvex-saas/CLAUDE.md) bevat de strategie, pakketprijzen, gebouwde onderdelen, beveiliging en livegang van Lorvex Bestellen.

- `src/app/page.tsx` bevat de horeca-homepage, proefmaand, klantverhaal en pakketpresentatie. Hergebruik het bestaande Lorvex-logo, de film en iconen.
- `src/lib/pricing.ts` bevat de pakketprijzen en inbegrepen diensten. `src/components/bestellen/Calculator.tsx` vergelijkt alleen de orders die naar direct bestellen overstappen. Thuisbezorgd blijft een kanaal voor bereik.
- `src/components/bestellen/Kitchen.tsx` is de interactieve oefening met fictieve orders en betalingen. De echte bestel- en beheersoftware zit in de [SaaS-repository](https://github.com/RobertDev072/lorvex-bestellen).
- `src/app/inloggen/page.tsx` gebruikt `LORVEX_BESTELLEN_URL` om na acceptatie van de live SaaS naar het klantenportaal te verwijzen. Gebruik daarvoor `https://bestellen.lorvex.nl`. Bij ontbrekende configuratie toont de route de contactoptie op deze site.
