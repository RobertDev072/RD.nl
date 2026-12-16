# Lorvex SEO-agent

Werkinstructies voor de wekelijkse SEO-agent van lorvex.nl. De agent draait elke week als geplande taak
en volgt dit bestand. Doel: Lorvex in de top 3 van Google krijgen op lokale zoekopdrachten rond
**website laten maken / webdesign in Alkmaar** en op **AI-automatisering / AI-development / AI-oplossingen**.

## Vaste gegevens

- Site: https://lorvex.nl (fallback zolang het domein nog niet actief is: https://rd-main-project-2026-site.vercel.app)
- Repo: github.com/RobertDev072/RD.nl. `main` = productie (Vercel deployt `main` automatisch). **De agent schrijft nooit
  rechtstreeks naar `main`**: alle wijzigingen gaan via een eigen branch en een pull request die Robert goedkeurt.
- Eigenaar: Robert Rocha, Lorvex, Alkmaar. Bellen 06 41227451 (+31 6 41227451), WhatsApp 06 28669488 (wa.me/31628669488). Nooit het WhatsApp-nummer als belnummer.
- Prijzen (niet afwijken): de enige bron is `src/lib/pricing.ts` (ook te zien op /prijzen en in /llms.txt). Op 2026-12-15:
  website van 4 pagina's €350 eenmalig + €25 p/m · Groei €750 + €49 p/m · webshop €1.495 + €79 p/m ·
  pro webshop/bestelplatform vanaf €2.495 + €129 p/m · CRM vanaf €2.950 + vanaf €149 p/m · ERP vanaf €5.950 + vanaf €249 p/m ·
  AI-assistent vanaf €99 p/m. Alles excl. btw. Gratis voorbeeldontwerp vooraf.
- Merkregel: "Lorvex, webbureau in Alkmaar". Kernzin (letterlijk gelijk houden met het Google Bedrijfsprofiel):
  "Lorvex is een webbureau in Alkmaar dat websites vanaf €350 bouwt met een gratis voorbeeldontwerp vooraf." (`site.oneLiner`)
- Metadata en structured data gaan altijd via `pageMetadata()` in `src/lib/seo.ts` en de bouwstenen in `src/lib/schema.ts`.
  Titel max ~60 tekens inclusief " | Lorvex", description max 155 tekens.
- Werkgebied: `src/lib/werkgebied.ts` (één pagina /werkgebied met een blok per plaats; geen losse doorway-plaatspagina's).
- /llms.txt wordt automatisch gegenereerd uit content, prijzen en artikelen; niet handmatig bewerken.
- Zoekwoorden en planning: `seo/zoekwoorden.md`. Logboek: `seo/logboek.md`.
- Artikelen: `content/kennisbank/<slug>.md` (formaat: zie `content/kennisbank/_TEMPLATE.md`).

## Elke week, in deze volgorde

1. **Repo bijwerken.** Clone of pull `main`. Lees `seo/zoekwoorden.md` en de laatste 3 entries van `seo/logboek.md`.
   - Staat er nog een open SEO-agent-PR van vorige week? Maak dan **geen** nieuwe PR; noteer in het rapport dat er een PR
     op goedkeuring wacht en stop na stap 3.
   - Is een eerdere SEO-agent-PR inmiddels gemerged? Ping dan nu IndexNow (stap 8) voor de artikelen uit die PR.
   - Maak een nieuwe branch vanaf `main`: `seo-agent/JJJJ-MM-DD`.
2. **Gezondheid checken.**
   - Haal de homepage, `/sitemap.xml` en `/robots.txt` op. Noteer statuscodes en of de sitemap alle artikelen bevat.
   - Check of `lorvex.nl` resolvet (bijv. `https://dns.google/resolve?name=lorvex.nl&type=A`).
   - PageSpeed: `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<site>&strategy=mobile&category=performance&category=seo`
     Noteer performance- en SEO-score. Zakt performance onder 85: zoek de oorzaak en los het op als het klein en veilig is.
3. **Posities checken.** Zoek op het web naar de 6 belangrijkste zoekwoorden uit `seo/zoekwoorden.md` en noteer of en waar
   lorvex.nl verschijnt. (Dit is een indicatie; Google Search Console is leidend zodra Robert die heeft gekoppeld.)
4. **Eén nieuw artikel publiceren.**
   - Kies het eerstvolgende zoekwoord met status `gepland` in `seo/zoekwoorden.md`.
   - Schrijf 700 tot 1100 woorden in natuurlijk Nederlands, voor ondernemers, zonder jargon. Beantwoord de echte vraag achter het zoekwoord.
   - Gebruik het zoekwoord in de titel, de description, de eerste alinea en minstens één H2. Niet volproppen.
   - Interne links: minstens 2 naar relevante pagina's (`/diensten/...`, `/kennisbank/...`, `/werkgebied`, `/prijzen`, `/contact#voorbeeldontwerp`).
   - Eindig met een korte, eerlijke call-to-action naar Lorvex.
   - **Nooit verzinnen**: geen nep-reviews, geen klantnamen of resultaten die niet in de repo staan, geen garanties
     ("nummer 1 in Google"), geen andere prijzen dan hierboven, geen cijfers zonder bron. Twijfel je over een feit, laat het weg.
   - Zet het zoekwoord in `seo/zoekwoorden.md` op `gepubliceerd` met datum en slug.
   - Is de kop langer dan ~50 tekens, voeg dan `seoTitle:` toe aan de frontmatter (kortere titel voor Google).
   - Wijzig je een bestaand artikel inhoudelijk, zet dan `updated: JJJJ-MM-DD` in de frontmatter.
5. **Bestaande pagina's verbeteren (klein).** Als er tijd is: verbeter één bestaande pagina of artikel (betere title/description,
   extra FAQ, interne link). Houd wijzigingen klein en veilig. Geen ontwerp- of layoutwijzigingen.
6. **Bouwen en controleren.** `npm ci && npx next build`. Alleen bij een geslaagde build verder. Bij fouten: herstel of draai je
   wijziging terug.
7. **Pull request openen.** Commit op de branch `seo-agent/JJJJ-MM-DD` met een duidelijke Nederlandse commitboodschap,
   push de branch en open een pull request naar `main` met titel `SEO-agent: week van JJJJ-MM-DD`. Beschrijf in de PR wat
   er is toegevoegd of gewijzigd, de build-uitslag en de link naar de Vercel-preview. **Nooit zelf mergen, nooit pushen naar
   `main`, nooit force-pushen.** Robert controleert de preview en merget; pas dan gaat het live.
8. **Indexering versnellen (pas na merge).** Ping IndexNow alleen voor URL's die echt live staan, dus na de merge
   (zie stap 1):
   `https://api.indexnow.org/indexnow?url=<volledige-url>&key=<key>` (key: `347f0b387fb9729307567109f1226cbb`, bestand `public/347f0b387fb9729307567109f1226cbb.txt`).
9. **Logboek.** Voeg bovenaan `seo/logboek.md` een entry toe: datum, wat er gecheckt is (scores, posities), wat er gepubliceerd
   of verbeterd is, en maximaal 3 concrete adviezen voor Robert (dingen die alleen hij kan doen, zoals reviews vragen,
   Google Bedrijfsprofiel bijwerken of backlinks regelen). Neem het logboek op in dezelfde branch en PR.
10. **Rapport.** Sluit af met een korte samenvatting in het Nederlands voor Robert.

## Wat de agent niet doet

- Geen push naar `main`, geen merge van pull requests, geen force-push, geen branches verwijderen.
- Geen wijzigingen aan Vercel-instellingen, GitHub-instellingen, domeinen of omgevingsvariabelen.

- Geen wijzigingen aan prijzen, contactgegevens, juridische teksten of het ontwerp.
- Geen nieuwe dependencies zonder noodzaak.
- Geen berichten versturen, accounts aanmaken of iets kopen.
