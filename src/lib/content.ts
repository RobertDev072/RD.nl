export type IconName = 'monitor' | 'app' | 'layers' | 'phone' | 'sparkles' | 'search' | 'server' | 'bot' | 'bulb' | 'bag' | 'utensils' | 'users' | 'workflow';

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  menu: string;
  short: string;
  /** Hoofdzoekwoord van de pagina (zie seo/zoekwoorden.md). */
  keyword: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  features: { title: string; text: string }[];
  includes: string[];
  faq: { q: string; a: string }[];
  projects: string[];
  /** Pakket uit src/lib/pricing.ts waar de prijs van deze dienst vandaan komt. */
  plan?: string;
  /** Laatste inhoudelijke wijziging (voor de sitemap). */
  updated: string;
  /** Langere SEO-tekst onder de kaarten: koppen met alinea's. */
  body?: { h: string; p: string[] }[];
};

export const services: Service[] = [
  {
    slug: 'websites-laten-maken',
    icon: 'monitor',
    title: 'Websites',
    menu: 'Website laten maken',
    short: 'Snelle, strakke sites die bezoekers laten bellen, boeken of kopen.',
    keyword: 'website laten maken alkmaar',
    seoTitle: 'Website laten maken in Alkmaar vanaf €350',
    seoDescription: 'Website laten maken in Alkmaar? Lorvex bouwt snelle websites op maat vanaf €350 + €25 p/m, incl. hosting en onderhoud. Eerst een gratis voorbeeldontwerp.',
    headline: 'Een website die klanten oplevert.',
    intro: 'Geen sjabloon met jouw logo erop, maar een site die past bij je zaak. Mobiel eerst, razendsnel en gebouwd om van bezoekers klanten te maken. Je ziet eerst gratis een voorbeeldontwerp.',
    features: [
      { title: 'Mobiel eerst', text: 'De meeste bezoekers komen via hun telefoon. Daar ontwerp ik eerst voor.' },
      { title: 'Eén duidelijke actie', text: 'Bellen, appen, boeken of een offerte. Bezoekers zien direct wat ze moeten doen.' },
      { title: 'Vindbaar in Google', text: 'Snelle laadtijd, goede titels en structuur, gekoppeld aan je Google Bedrijfsprofiel.' },
      { title: 'Zelf aanpassen', text: 'Teksten en foto’s wijzig je zelf, of je appt mij en ik doe het.' }
    ],
    includes: ['Ontwerp op maat', 'Mobiel en desktop', 'SEO-basis', 'WhatsApp- of belknop', 'Domein, mail en hosting', 'Statistieken'],
    faq: [
      { q: 'Wat kost een website laten maken in Alkmaar?', a: 'Bij Lorvex kost een website van 4 pagina’s €350 eenmalig, plus €25 per maand voor hosting, domein, mail en onderhoud (excl. btw). Een site tot 8 pagina’s met lokale SEO en online afspraken kost €750 eenmalig en €49 per maand.' },
      { q: 'Krijg ik eerst een voorbeeld?', a: 'Ja. Je krijgt gratis een voorbeeldontwerp van je nieuwe site. Pas als je verder wilt, betaal je de helft van de bouw; de rest betaal je bij de livegang.' },
      { q: 'Hoe snel staat mijn site live?', a: 'Een eenvoudige site staat vaak binnen een paar weken online. Het voorbeeldontwerp zie je eerder, zodat je meteen weet waar je aan toe bent.' },
      { q: 'Van wie is de website?', a: 'Van jou. Na betaling van de bouw zijn ontwerp, teksten en foto’s van jou. Stop je met het maandpakket, dan zetten we domein en site kosteloos over.' },
      { q: 'Kan mijn bestaande site vernieuwd worden?', a: 'Ja. Je domein blijft gewoon, ik verbeter ontwerp, snelheid, teksten en foto’s.' },
      { q: 'Werk je ook buiten Alkmaar?', a: 'Ja. Lorvex werkt in heel Noord-Holland, van Heiloo en Heerhugowaard tot Den Helder, Hoorn en Haarlem, en online in de rest van Nederland.' }
    ],
    projects: ['sg-onderneming', 'bn-elektra'],
    plan: 'start',
    updated: '2026-12-15',
    body: [
      { h: 'Website laten maken in Alkmaar', p: [
        'Lorvex is een webbureau in Alkmaar. We bouwen websites voor ondernemers in Alkmaar en de rest van Noord-Holland: van installateurs en bouwbedrijven tot kappers, restaurants, coaches en dienstverleners. Elke site maken we op maat, zonder standaardthema, zodat hij past bij jouw zaak en jouw klanten.',
        'Een website is voor ons pas af als hij iets oplevert. Daarom bouwen we elke site rond één doel: dat bezoekers bellen, appen, een afspraak maken of een offerte aanvragen. Alles wat daar niet aan bijdraagt laten we weg.'
      ] },
      { h: 'Waar een goede website aan voldoet', p: [
        'Snel laden, ook op een telefoon met slecht bereik. Een duidelijke boodschap in de eerste seconden. Eén opvallende actie, zoals een WhatsApp- of belknop. Echte foto’s en projecten die vertrouwen geven. En een technische basis waar Google mee uit de voeten kan: nette titels, een logische opbouw, structured data en een sitemap.',
        'Dat laatste is belangrijk als je gevonden wilt worden op zoekopdrachten als “website laten maken Alkmaar” of “loodgieter Heiloo”. We koppelen je site ook aan je Google Bedrijfsprofiel, zodat je in de kaart en de lokale resultaten verschijnt.'
      ] },
      { h: 'Zo werken we', p: [
        'Je appt of belt ons en vertelt kort wat je zoekt. Daarna krijg je een gratis voorbeeldontwerp, zodat je ziet hoe je nieuwe site eruit kan zien voordat je iets beslist. Ben je enthousiast, dan bouwen we de site af, zetten we hem live op je eigen domein en regelen we mail en hosting als je dat wilt.',
        'Na de livegang blijven we bereikbaar. Hosting, back-ups, updates en kleine wijzigingen zitten in je maandbedrag: heb je een aanpassing nodig, dan bel of app je en regelen we het. Je spreekt altijd direct met Robert, de bouwer zelf, zonder ticketsysteem.'
      ] },
      { h: 'Wat kost een website laten maken?', p: [
        'Een website van 4 pagina’s begint bij €350 eenmalig, plus €25 per maand voor hosting, domein, mail en onderhoud. Wil je meer aanvragen uit Google, dan past het pakket Groei: tot 8 pagina’s, online afspraken en lokale SEO voor €750 eenmalig en €49 per maand. Alle prijzen zijn exclusief btw en staan op de prijzenpagina. Je weet vooraf precies waar je aan toe bent.'
      ] },
      { h: 'Ook buiten Alkmaar', p: [
        'We werken voor ondernemers in Alkmaar, Heiloo, Heerhugowaard, Langedijk, Bergen, Castricum, Schagen, Hoorn, Den Helder, Haarlem en de rest van Noord-Holland. Kennismaken kan op locatie, telefonisch of via een videogesprek.'
      ] }
    ]
  },
  {
    slug: 'webshop-laten-maken',
    icon: 'bag',
    title: 'Webshops',
    menu: 'Webshop laten maken',
    short: 'Online verkopen met iDEAL, zonder commissie per bestelling.',
    keyword: 'webshop laten maken alkmaar',
    seoTitle: 'Webshop laten maken in Alkmaar, zonder commissie',
    seoDescription: 'Webshop laten maken in Alkmaar? Lorvex bouwt webshops met iDEAL en eigen beheer, zonder commissie per bestelling. Vanaf €1.495 + €79 p/m.',
    headline: 'Een webshop die van jou is.',
    intro: 'Verkoop online onder je eigen naam, met iDEAL en een beheeromgeving die je zelf snapt. Lorvex rekent geen commissie per bestelling: de omzet is van jou.',
    features: [
      { title: 'Betalen met iDEAL', text: 'Via Mollie: iDEAL, creditcard en andere methodes. Het geld komt op jouw rekening.' },
      { title: 'Zelf beheren', text: 'Producten, voorraad, bestellingen en omzet in één overzicht, met export naar Excel.' },
      { title: 'Verzenden of afhalen', text: 'Verzendkosten, afhalen in de winkel of bezorgen in de buurt: jij bepaalt de opties.' },
      { title: 'Vindbaar in Google', text: 'Snelle productpagina’s met nette titels en structuur, zodat je ook via Google verkoopt.' }
    ],
    includes: ['Ontwerp op maat', 'Tot 100 producten', 'iDEAL en creditcard (Mollie)', 'Voorraad en bestellingen', 'Bevestigingsmails', 'Hosting en onderhoud'],
    faq: [
      { q: 'Wat kost een webshop laten maken bij Lorvex?', a: 'Een webshop tot 100 producten kost €1.495 eenmalig, plus €79 per maand voor hosting, domein, mail en onderhoud (excl. btw). Grotere webshops en bestelplatforms beginnen bij €2.495 eenmalig en €129 per maand.' },
      { q: 'Betaal ik commissie per bestelling?', a: 'Nee. Lorvex rekent geen commissie per bestelling. Je betaalt alleen de gewone transactiekosten van je betaalprovider, zoals Mollie, en die betaal je aan die provider zelf.' },
      { q: 'Kan ik mijn producten zelf toevoegen?', a: 'Ja. In de beheeromgeving voeg je producten, foto’s en prijzen toe, houd je de voorraad bij en zie je je bestellingen en omzet.' },
      { q: 'Werkt het ook voor een restaurant of afhaalzaak?', a: 'Ja. Daarvoor bouwen we een eigen bestelplatform met bezorgen, afhalen en een melding in de keuken, zoals bij Hewitt & Hewitt. Zie online bestellen zonder commissie.' },
      { q: 'Krijg ik eerst een voorbeeld?', a: 'Ja. Je ziet gratis een voorbeeldontwerp van je webshop voordat je iets betaalt.' }
    ],
    projects: ['hewitt-hewitt'],
    plan: 'webshop',
    updated: '2026-12-15',
    body: [
      { h: 'Webshop laten maken in Alkmaar', p: [
        'Lorvex bouwt webshops voor winkels, merken en makers in Alkmaar en de rest van Noord-Holland. Geen standaardthema met jouw logo erop, maar een shop die past bij je producten en je klanten. Je verkoopt onder je eigen naam en op je eigen domein.',
        'Elke webshop werkt eerst goed op de telefoon, want daar wordt het meest besteld. Productfoto’s laden snel, de knop om te bestellen is altijd in beeld en afrekenen met iDEAL kost een paar tikken.'
      ] },
      { h: 'Geen commissie, wel je eigen klanten', p: [
        'Verkoop je via een marktplaats of bestelplatform, dan betaal je vaak een percentage van elke bestelling en blijven de klantgegevens bij het platform. Met een eigen webshop betaal je een vast maandbedrag. Elke extra bestelling kost je niets extra aan Lorvex.',
        'De klant bestelt bij jou. Je ziet wie er bestelt, kunt klanten met hun toestemming op de hoogte houden en bouwt een eigen vaste klantenkring op.'
      ] },
      { h: 'Wat zit er in een Lorvex-webshop?', p: [
        'Een ontwerp op maat, tot 100 producten met foto’s en opties, betalen met iDEAL en creditcard via Mollie, verzend- en afhaalopties, bevestigingsmails vanaf je eigen domein en een beheeromgeving voor producten, voorraad, bestellingen en omzet. Hosting, back-ups, updates en 2 uur wijzigingen per maand zitten in het maandbedrag.'
      ] },
      { h: 'Wat kost een webshop laten maken?', p: [
        'Een webshop tot 100 producten kost €1.495 eenmalig en €79 per maand. Heb je meer producten, koppelingen met je boekhouding of kassa, of een bestelsysteem voor je restaurant, dan begint het pakket Pro webshop of bestelplatform bij €2.495 eenmalig en €129 per maand. Alle prijzen zijn exclusief btw.'
      ] },
      { h: 'Zo werken we', p: [
        'Je vertelt kort wat je verkoopt en aan wie. Daarna krijg je gratis een voorbeeldontwerp van je webshop. Ga je verder, dan richten we de shop in, zetten we de betalingen klaar en gaat hij live op je eigen domein. Na de livegang blijf je één aanspreekpunt houden: Robert, die de shop ook gebouwd heeft.'
      ] }
    ]
  },
  {
    slug: 'online-bestellen-zonder-commissie',
    icon: 'utensils',
    title: 'Online bestellen',
    menu: 'Online bestellen zonder commissie',
    short: 'Eigen bestelsite voor restaurants en afhaalzaken, met 0% commissie.',
    keyword: 'online bestellen zonder commissie',
    seoTitle: 'Bestelsysteem zonder commissie voor je restaurant',
    seoDescription: 'Eigen bestelsite voor je restaurant of afhaalzaak: bestellen met iDEAL, bezorgen of afhalen en een bon in de keuken. 0% commissie. Lorvex, Alkmaar.',
    headline: 'Elke bestelling, zonder commissie.',
    intro: 'Een eigen bestelplatform onder je eigen naam. Klanten bestellen en betalen online, jij krijgt de bestelling direct in de keuken. Geen percentage per bestelling naar een platform.',
    features: [
      { title: 'Menu met opties', text: 'Je hele kaart online, met keuzes per gerecht, specials en gerechten die je tijdelijk uitzet.' },
      { title: 'Bezorgen of afhalen', text: 'Bezorgdagen, tijden, minimumbedrag en bezorgkosten stel je zelf in.' },
      { title: 'Bon in de keuken', text: 'Nieuwe bestelling? Je krijgt direct een melding en een bon om mee te werken.' },
      { title: 'Betalen met iDEAL', text: 'Online betalen via Mollie, of contant bij ontvangst als je dat wilt aanbieden.' }
    ],
    includes: ['Bestelsite op je eigen domein', 'iDEAL via Mollie', 'Bezorgen en afhalen', 'Melding en bon in de keuken', 'Beheer met Excel-export', 'Bevestigingsmails'],
    faq: [
      { q: 'Wat levert een eigen bestelsite op?', a: 'Bij Hewitt & Hewitt kwamen in de eerste 3 dagen 17 bestellingen binnen, samen €834 omzet (incl. btw), met 0% commissie per bestelling. De cijfers komen uit hun eigen dashboard (december 2026).' },
      { q: 'Moet ik stoppen met Thuisbezorgd?', a: 'Nee. Je kunt een eigen bestelsite gewoon naast een platform gebruiken. Vaste klanten bestellen dan direct bij jou, zonder commissie, terwijl nieuwe klanten je via het platform blijven vinden.' },
      { q: 'Wat kost een eigen bestelplatform?', a: 'Een bestelplatform valt onder het pakket Pro webshop of bestelplatform: vanaf €2.495 eenmalig en €129 per maand voor hosting, onderhoud en 4 uur doorontwikkeling (excl. btw). Je krijgt vooraf een vaste prijs.' },
      { q: 'Hoe betalen klanten?', a: 'Met iDEAL en andere methodes via Mollie. Contant bij ontvangst kan ook, als je dat wilt aanbieden.' },
      { q: 'Kan ik het menu zelf aanpassen?', a: 'Ja. Gerechten, prijzen, foto’s en beschikbaarheid pas je zelf aan in de beheeromgeving. Is iets op, dan zet je het met één klik tijdelijk uit.' }
    ],
    projects: ['hewitt-hewitt'],
    plan: 'pro-webshop',
    updated: '2026-12-15',
    body: [
      { h: 'Waarom een eigen bestelsite?', p: [
        'Bestelplatforms brengen klanten, maar rekenen een percentage van elke bestelling en houden de klantgegevens bij zich. Een eigen bestelsite werkt andersom: je betaalt een vast bedrag per maand, elke bestelling levert de volle omzet op en je bouwt een eigen klantenkring op.',
        'Een eigen bestelsite vervangt een platform niet per se. Veel ondernemers gebruiken beide: het platform voor nieuwe klanten, de eigen site voor vaste klanten die liever direct bij de zaak bestellen.'
      ] },
      { h: 'Praktijkvoorbeeld: Hewitt & Hewitt', p: [
        'Hewitt & Hewitt maakt authentiek Surinaams eten en bezorgt in Oterleek en omgeving. Lorvex bouwde hun bestelplatform op hewitt-hewitt.nl: de hele kaart online, keuzes per gerecht, bezorgen of afhalen, betalen met iDEAL of contant en een melding met bon in de keuken.',
        'In de eerste 3 dagen kwamen er 17 bestellingen binnen, samen €834 omzet inclusief btw, met een gemiddelde bestelling van €49. Er ging 0% commissie naar een platform. De cijfers komen uit het eigen dashboard van Hewitt & Hewitt en zijn gedeeld met toestemming.'
      ] },
      { h: 'Wat je krijgt', p: [
        'Een bestelsite op je eigen domein in je eigen huisstijl. Je menu met foto’s, opties en specials. Bezorgen en afhalen met je eigen tijden, minimumbedrag en bezorgkosten. Betalen met iDEAL via Mollie. Een melding en bon in de keuken bij elke bestelling. En een beheeromgeving met je bestellingen, producten en omzet, met export naar Excel.'
      ] },
      { h: 'Voor wie?', p: [
        'Voor restaurants, afhaalzaken, foodtrucks, cateraars en bakkerijen in Alkmaar en de rest van Noord-Holland die bestellingen nu via de telefoon, WhatsApp of een platform met commissie binnenkrijgen.'
      ] },
      { h: 'Wat kost het?', p: [
        'Een bestelplatform begint bij €2.495 eenmalig en €129 per maand, exclusief btw. Daarin zitten hosting, back-ups, onderhoud, 10 zakelijke mailboxen en 4 uur doorontwikkeling per maand. Je ziet eerst gratis een voorbeeldontwerp en krijgt daarna een vaste prijs.'
      ] }
    ]
  },
  {
    slug: 'crm-systeem-op-maat',
    icon: 'users',
    title: 'CRM op maat',
    menu: 'CRM-systeem op maat',
    short: 'Klanten, offertes en opvolging op één plek, rond jouw werkwijze.',
    keyword: 'crm laten maken',
    seoTitle: 'CRM laten maken: CRM-systeem op maat uit Alkmaar',
    seoDescription: 'CRM laten maken dat past bij hoe jij werkt: klanten, offertes, opvolging, website en WhatsApp op één plek. Vanaf €2.950. Lorvex, webbureau in Alkmaar.',
    headline: 'Al je klanten op één plek.',
    intro: 'Geen standaardpakket waar je je werkwijze op moet aanpassen, maar een CRM dat precies doet wat jouw bedrijf nodig heeft. Gekoppeld aan je website, mail en WhatsApp.',
    features: [
      { title: 'Klantkaart', text: 'Alle contactmomenten, offertes en afspraken per klant in één overzicht.' },
      { title: 'Opvolging', text: 'Herinneringen zodat geen aanvraag of offerte blijft liggen.' },
      { title: 'Koppelingen', text: 'Aanvragen van je website komen automatisch binnen, net als mail en WhatsApp.' },
      { title: 'Rollen en rechten', text: 'Iedereen in je team ziet wat voor hem of haar bedoeld is.' }
    ],
    includes: ['Klanten en contactmomenten', 'Offertes en pipeline', 'Koppeling met website en WhatsApp', 'Herinneringen en opvolging', 'Accounts en rollen', 'Hosting in de EU'],
    faq: [
      { q: 'Wat kost een CRM op maat?', a: 'Een CRM op maat begint bij €2.950 eenmalig en vanaf €149 per maand voor hosting in de EU, back-ups, onderhoud en 4 uur doorontwikkeling (excl. btw). Na een kort gesprek krijg je een vaste prijs.' },
      { q: 'Waarom op maat en niet een standaard CRM?', a: 'Een standaardpakket is prima als je werkwijze erin past. Op maat is zinvol als je nu veel met Excel, losse lijstjes of dubbel invoeren werkt, of als je koppelingen nodig hebt die een standaardpakket niet heeft.' },
      { q: 'Van wie zijn de gegevens?', a: 'Van jou. De data staat in een database in de EU en je kunt hem altijd exporteren.' },
      { q: 'Kan het CRM later groeien?', a: 'Ja. We beginnen met de kern en bouwen uit wanneer je dat nodig hebt, bijvoorbeeld met offertes, planning of facturatie.' },
      { q: 'Wat is het verschil tussen een CRM en een ERP?', a: 'Een CRM draait om klanten en verkoop: contactmomenten, offertes en opvolging. Een ERP draait om de bedrijfsvoering: planning, voorraad, inkoop en facturatie.' }
    ],
    projects: [],
    plan: 'crm',
    updated: '2026-12-15',
    body: [
      { h: 'Wat is een CRM?', p: [
        'CRM staat voor customer relationship management. Het is het systeem waarin je bijhoudt wie je klanten zijn, wanneer je ze sprak, welke offerte openstaat en wat de volgende stap is. Veel kleine bedrijven doen dat nu met Excel, een notitieboek en hun inbox. Dat werkt, tot er iets blijft liggen.'
      ] },
      { h: 'Wanneer is een CRM op maat zinvol?', p: [
        'Als je veel aanvragen krijgt via verschillende kanalen, als je met meer mensen klanten bedient, of als je gegevens nu op meerdere plekken invoert. Een CRM op maat volgt jouw werkwijze in plaats van andersom en koppelt met de systemen die je al gebruikt.',
        'Lorvex draait zelf ook op een eigen CRM: aanvragen via deze website komen automatisch binnen, inclusief de toestemming van de aanvrager en de status van de opvolging.'
      ] },
      { h: 'Wat we bouwen', p: [
        'Een overzicht van klanten en contactmomenten, offertes en een pipeline van aanvraag tot opdracht, herinneringen voor opvolging, accounts en rollen voor je team en koppelingen met je website, mail en WhatsApp. Waar het tijd bespaart zetten we AI in, bijvoorbeeld om aanvragen automatisch samen te vatten of een conceptantwoord klaar te zetten.'
      ] },
      { h: 'Zo pakken we het aan', p: [
        'We beginnen met een gesprek over hoe je nu werkt en waar het misgaat. Daarna bouwen we eerst de kern, zodat je snel kunt beginnen, en breiden we uit op basis van wat je in de praktijk nodig hebt. De data staat in de EU, met dagelijkse back-ups.'
      ] },
      { h: 'Wat kost een CRM laten maken?', p: [
        'Een CRM op maat begint bij €2.950 eenmalig. Daarna betaal je vanaf €149 per maand voor hosting, back-ups, beveiligingsupdates, support op werkdagen en 4 uur doorontwikkeling. Alle prijzen zijn exclusief btw. Na een kort gesprek krijg je een vaste prijs.'
      ] }
    ]
  },
  {
    slug: 'erp-systeem-op-maat',
    icon: 'workflow',
    title: 'ERP op maat',
    menu: 'ERP-systeem op maat',
    short: 'Van offerte tot factuur: planning, voorraad en administratie in één systeem.',
    keyword: 'erp op maat',
    seoTitle: 'ERP op maat: bedrijfssoftware voor het mkb',
    seoDescription: 'ERP op maat voor het mkb: planning, voorraad, inkoop en facturatie in één systeem, gekoppeld aan je boekhouding. Vanaf €5.950. Lorvex, Alkmaar.',
    headline: 'Je hele bedrijf in één systeem.',
    intro: 'Een ERP verbindt de onderdelen van je bedrijf, van offerte en planning tot voorraad en factuur. We bouwen het rond jouw processen en leveren het in fasen op, zodat je snel resultaat ziet.',
    features: [
      { title: 'Planning', text: 'Opdrachten, mensen en materiaal in één planning.' },
      { title: 'Voorraad en inkoop', text: 'Altijd weten wat er is, wat er nodig is en wat er besteld moet worden.' },
      { title: 'Facturatie', text: 'Van afgerond werk naar factuur, gekoppeld aan je boekhoudpakket.' },
      { title: 'Dashboards', text: 'Omzet, marge en voortgang in één oogopslag.' }
    ],
    includes: ['Analyse van je processen', 'Planning, voorraad en inkoop', 'Koppeling met boekhouding', 'Dashboards en rapportages', 'Gefaseerde oplevering', 'Onderhoud en support'],
    faq: [
      { q: 'Wat kost een ERP op maat?', a: 'ERP en bedrijfssystemen beginnen bij €5.950 eenmalig en vanaf €249 per maand voor hosting, onderhoud en 8 uur doorontwikkeling (excl. btw). We leveren in fasen op, zodat je eerst investeert in het deel dat het meeste oplevert.' },
      { q: 'Wat is het verschil tussen CRM en ERP?', a: 'Een CRM draait om klanten en verkoop. Een ERP draait om de bedrijfsvoering: planning, voorraad, inkoop en facturatie. Veel bedrijven beginnen met een CRM en breiden later uit.' },
      { q: 'Kan het koppelen met mijn boekhoudpakket?', a: 'De meeste bekende boekhoudpakketten bieden een koppeling (API). In het eerste gesprek kijken we welke koppelingen jij nodig hebt en wat daarvoor mogelijk is.' },
      { q: 'Hoe lang duurt het bouwen van een ERP?', a: 'Dat hangt af van de omvang. We beginnen met het onderdeel dat het meeste tijd bespaart en leveren dat eerst op. De rest volgt in fasen.' }
    ],
    projects: [],
    plan: 'erp',
    updated: '2026-12-15',
    body: [
      { h: 'Wat is een ERP-systeem?', p: [
        'ERP staat voor enterprise resource planning. Het is software die de bedrijfsvoering op één plek samenbrengt: offertes, planning, voorraad, inkoop, uren en facturatie. In plaats van losse spreadsheets en programma’s die niet met elkaar praten, werk je in één systeem waarin alles klopt.'
      ] },
      { h: 'Wanneer heb je een ERP op maat nodig?', p: [
        'Als je dezelfde gegevens op meerdere plekken invoert, als planning en voorraad niet op elkaar aansluiten, of als standaardsoftware te groot, te duur of te star is voor hoe jouw bedrijf werkt. Een ERP op maat volgt jouw processen en groeit mee.'
      ] },
      { h: 'Gefaseerd bouwen', p: [
        'Een ERP bouw je niet in één keer. We brengen eerst je processen in kaart en kiezen het onderdeel dat het meeste oplevert, bijvoorbeeld planning of facturatie. Dat leveren we eerst op. Daarna volgen de andere onderdelen, steeds met koppelingen naar de software die je al gebruikt.'
      ] },
      { h: 'AI waar het helpt', p: [
        'Waar het tijd bespaart, zetten we AI in: facturen en formulieren automatisch uitlezen, offertes voorbereiden of afwijkingen in voorraad en planning signaleren. Jij houdt altijd de controle en ziet wat het systeem doet.'
      ] },
      { h: 'Wat kost een ERP op maat?', p: [
        'ERP en bedrijfssystemen beginnen bij €5.950 eenmalig. Daarna betaal je vanaf €249 per maand voor hosting, back-ups, onderhoud, een vast aanspreekpunt en 8 uur doorontwikkeling. Alle prijzen zijn exclusief btw. Na een analyse van je processen krijg je een vaste prijs per fase.'
      ] }
    ]
  },
  {
    slug: 'ai-automatisering',
    icon: 'sparkles',
    title: 'AI en automatisering',
    menu: 'AI-automatisering',
    short: 'Aanvragen opvolgen via WhatsApp en afspraken automatisch inplannen.',
    keyword: 'ai automatisering mkb',
    seoTitle: 'AI-automatisering voor het mkb in Alkmaar',
    seoDescription: 'AI-automatisering die aanvragen via WhatsApp opvolgt, je agenda checkt en afspraken inplant. Vanaf €99 per maand. Lorvex, webbureau in Alkmaar.',
    headline: 'Mis nooit meer een klant.',
    intro: 'Terwijl jij aan het werk bent, beantwoordt een AI-agent berichten, checkt je agenda en zet de afspraak vast. Jij krijgt alleen een seintje.',
    features: [
      { title: 'WhatsApp-assistent', text: 'Beantwoordt vragen in jouw toon, dag en nacht.' },
      { title: 'Agenda-koppeling', text: 'Google Agenda of Outlook: alleen vrije tijden, met pauzes en buffers.' },
      { title: 'Herinneringen', text: 'Automatisch een dag van tevoren. Minder no-shows.' },
      { title: 'Reviews', text: 'Na de afspraak een vriendelijk verzoek om een review.' }
    ],
    includes: ['AI-agent', 'WhatsApp Business', 'Google Agenda of Outlook', 'Herinneringen', 'Reviewverzoek', 'Rapportage'],
    faq: [
      { q: 'Wat kost AI-automatisering?', a: 'Een AI-assistent voor WhatsApp en afspraken begint bij €99 per maand (excl. btw). Grotere koppelingen en agents op maat krijgen vooraf een vaste prijs.' },
      { q: 'Moet ik mijn agenda overzetten?', a: 'Nee. De agent werkt met je bestaande Google Agenda of Outlook.' },
      { q: 'Kan ik altijd zelf ingrijpen?', a: 'Ja. Je ziet alle gesprekken en kunt op elk moment zelf antwoorden.' },
      { q: 'Werkt het met mijn WhatsApp-nummer?', a: 'We koppelen via de officiële WhatsApp Business-mogelijkheden. In het eerste gesprek kijken we welke opzet bij jouw nummer en werkwijze past.' }
    ],
    projects: [],
    updated: '2026-12-15',
    body: [
      { h: 'Wat is AI-automatisering?', p: [
        'AI-automatisering is software die zelfstandig taken uitvoert die nu nog tijd kosten: berichten beantwoorden, afspraken plannen, gegevens overnemen of herinneringen sturen. Het verschil met gewone automatisering is dat een AI-agent taal begrijpt. Een klant kan gewoon in eigen woorden vragen of je donderdag nog plek hebt.'
      ] },
      { h: 'Voorbeeld: van WhatsApp-bericht naar afspraak', p: [
        'Een klant stuurt ’s avonds een WhatsApp-bericht. De AI-assistent beantwoordt de vraag in jouw toon, kijkt in je Google Agenda of Outlook welke tijden vrij zijn, zet de afspraak vast en stuurt een bevestiging. Een dag van tevoren gaat er automatisch een herinnering uit en na de afspraak een vriendelijk verzoek om een review. Jij krijgt alleen een seintje.'
      ] },
      { h: 'Voor wie?', p: [
        'Voor ondernemers die veel klantcontact hebben maar niet altijd hun telefoon kunnen pakken: kappers, salons, installateurs, coaches, praktijken en dienstverleners in Alkmaar en omgeving. Je houdt altijd zelf de regie en kunt elk gesprek overnemen.'
      ] },
      { h: 'Wat kost het?', p: [
        'Een AI-assistent voor WhatsApp en afspraken begint bij €99 per maand, exclusief btw. Grotere koppelingen, bijvoorbeeld met je CRM of administratie, krijgen vooraf een vaste prijs.'
      ] }
    ]
  },
  {
    slug: 'ai-development',
    icon: 'bot',
    title: 'AI-development',
    menu: 'AI-development',
    short: 'AI-agents, chatbots en slimme koppelingen in je eigen software.',
    keyword: 'ai development',
    seoTitle: 'AI-development: AI-agents en chatbots op maat',
    seoDescription: 'AI-development door Lorvex uit Alkmaar: AI-agents, chatbots op je eigen kennis en AI-koppelingen in je website, web app of systemen. Vaste prijs vooraf.',
    headline: 'AI gebouwd in jouw software.',
    intro: 'We bouwen AI in je website, web app of interne systemen. Een assistent die je eigen documenten kent, een agent die taken afrondt of een koppeling die data automatisch verwerkt.',
    features: [
      { title: 'AI-agents', text: 'Agents die zelfstandig stappen uitvoeren in je systemen, met duidelijke grenzen.' },
      { title: 'Chatbot op eigen kennis', text: 'Antwoorden op basis van jouw documenten, prijzen en voorwaarden.' },
      { title: 'Koppelingen', text: 'Taalmodellen gekoppeld aan je CRM, agenda, mail of database via API’s.' },
      { title: 'Privacy voorop', text: 'Duidelijke afspraken over data, met opslag in Europa waar dat kan.' }
    ],
    includes: ['AI-agents', 'Chatbot op eigen data', 'API-koppelingen', 'Node.js en TypeScript', 'Docker en cloud', 'Monitoring'],
    faq: [
      { q: 'Wat is AI-development?', a: 'Het ontwerpen en bouwen van software waarin AI een taak uitvoert, zoals vragen beantwoorden, documenten lezen of processen afhandelen.' },
      { q: 'Welke AI-modellen gebruiken jullie?', a: 'We kiezen per project het model dat het best past, van de grote taalmodellen tot kleinere modellen voor specifieke taken.' },
      { q: 'Is mijn data veilig?', a: 'We bouwen met duidelijke rechten, logging en waar mogelijk opslag in Europa. Je data wordt niet gebruikt om modellen te trainen.' }
    ],
    projects: [],
    updated: '2026-11-09',
    body: [
      { h: 'AI-development voor het mkb', p: [
        'Veel bedrijven willen iets met AI, maar weten niet waar ze moeten beginnen. Lorvex vertaalt AI naar concrete software die werk uit handen neemt. We beginnen klein, met één taak die veel tijd kost, en bouwen daar een betrouwbare oplossing voor die past in de systemen die je al gebruikt.'
      ] },
      { h: 'Wat we bouwen', p: [
        'Chatbots die vragen van klanten beantwoorden op basis van jouw eigen informatie. AI-agents die offertes voorbereiden, e-mails sorteren of gegevens overnemen in je administratie. Koppelingen die taalmodellen verbinden met je CRM, agenda of database. En dashboards waarin je ziet wat de AI doet, zodat jij altijd de controle houdt.'
      ] },
      { h: 'Van idee tot productie', p: [
        'Robert, oprichter van Lorvex, heeft een achtergrond als developer en systeembeheerder. Daardoor bouwen we niet alleen een slimme demo, maar ook de techniek eromheen: hosting, beveiliging, monitoring en onderhoud. Zo draait je AI-oplossing stabiel, ook als het druk wordt.'
      ] }
    ]
  },
  {
    slug: 'ai-oplossingen',
    icon: 'bulb',
    title: 'AI-oplossingen',
    menu: 'AI-oplossingen',
    short: 'Concrete AI-toepassingen die vanaf week één tijd besparen.',
    keyword: 'ai oplossingen mkb',
    seoTitle: 'AI-oplossingen voor ondernemers in Alkmaar',
    seoDescription: 'Praktische AI-oplossingen voor het mkb in Alkmaar en Noord-Holland: klantvragen, offertes, administratie en planning automatisch. Lorvex, AI tech company.',
    headline: 'AI die vanaf dag één helpt.',
    intro: 'Geen hype, maar oplossingen die je morgen kunt gebruiken. We kijken waar je de meeste tijd verliest en zetten AI precies daar in.',
    features: [
      { title: 'Klantvragen', text: 'Veelgestelde vragen automatisch beantwoord via WhatsApp, mail of je website.' },
      { title: 'Offertes en mails', text: 'Concepten in je eigen stijl, klaar om te controleren en te versturen.' },
      { title: 'Administratie', text: 'Facturen, formulieren en documenten automatisch uitgelezen en verwerkt.' },
      { title: 'Planning', text: 'Afspraken, herinneringen en reviewverzoeken zonder handwerk.' }
    ],
    includes: ['Gratis AI-scan', 'Advies op maat', 'Bouw en koppeling', 'Uitleg en training', 'Meten wat het oplevert', 'Doorontwikkeling'],
    faq: [
      { q: 'Wat kan AI voor mijn bedrijf doen?', a: 'Vooral terugkerend werk overnemen: vragen beantwoorden, plannen, teksten opstellen en gegevens verwerken. In een korte scan bekijken we waar het bij jou het meest oplevert.' },
      { q: 'Heb ik technische kennis nodig?', a: 'Nee. Wij bouwen en koppelen alles. Jij gebruikt het via de apps die je al kent, zoals WhatsApp, mail en je agenda.' },
      { q: 'Wat kost een AI-oplossing?', a: 'Je krijgt vooraf een vaste prijs. AI-assistenten beginnen bij €99 per maand; grotere koppelingen en agents op maat krijgen een offerte.' }
    ],
    projects: [],
    updated: '2026-11-09',
    body: [
      { h: 'Praktische AI voor ondernemers', p: [
        'AI-oplossingen hoeven niet groot of duur te zijn. Vaak zit de winst in kleine, steeds terugkerende taken: dezelfde vragen beantwoorden, afspraken heen en weer plannen, offertes overtypen of facturen invoeren. Lorvex zet AI precies daar in, zodat jij en je team tijd overhouden voor het werk dat ertoe doet.'
      ] },
      { h: 'Hoe we beginnen', p: [
        'We starten met een korte, gratis AI-scan: waar gaat de meeste tijd naartoe en wat is makkelijk te automatiseren? Daarna bouwen we één oplossing, meten we wat die oplevert en breiden we pas uit als het werkt. Geen langlopende trajecten, wel resultaat dat je ziet.'
      ] },
      { h: 'Voor bedrijven in Alkmaar en Noord-Holland', p: [
        'We werken voor ondernemers in Alkmaar, Heiloo, Heerhugowaard, Castricum, Bergen en omgeving. Liever eerst zien hoe het werkt? Bekijk de demo waarin een AI-assistent een WhatsApp-bericht omzet in een afspraak in de agenda.'
      ] }
    ]
  },
  {
    slug: 'web-apps',
    icon: 'app',
    title: 'Web apps',
    menu: 'Web app laten maken',
    short: 'Klantportalen, boekingssystemen en dashboards op maat.',
    keyword: 'web app laten maken',
    seoTitle: 'Web app laten maken: maatwerk uit Alkmaar',
    seoDescription: 'Web app op maat: klantportalen, boekingssystemen en dashboards met API-koppelingen. Gebouwd met React en Node.js door Lorvex, webbureau in Alkmaar.',
    headline: 'Software die precies past bij hoe jij werkt.',
    intro: 'Excel-lijsten, losse formulieren en handwerk vervangen door één systeem dat in de browser draait, op elk scherm.',
    features: [
      { title: 'Inloggen en rollen', text: 'Klanten, medewerkers en beheerders zien elk wat voor hen bedoeld is.' },
      { title: 'Koppelingen', text: 'Agenda, betalingen, boekhouding of je eigen systemen via API’s.' },
      { title: 'Realtime', text: 'Live data, meldingen en statussen zonder te verversen.' },
      { title: 'Veilig opgeslagen', text: 'Data in Europa, met back-ups en duidelijke rechten.' }
    ],
    includes: ['React en Node.js', 'Database en beheer', 'API-koppelingen', 'Accounts en rollen', 'Testen en livegang', 'Doorontwikkeling'],
    faq: [
      { q: 'Wat is het verschil met een website?', a: 'Een website laat zien wie je bent. Een web app doet werk voor je: plannen, beheren, berekenen of automatiseren.' },
      { q: 'Kan het later uitgebreid worden?', a: 'Ja. Ik bouw modulair, zodat nieuwe functies erbij kunnen wanneer je groeit.' }
    ],
    projects: ['goaltje', 'veripasso'],
    updated: '2026-11-09'
  },
  {
    slug: 'saas-ontwikkeling',
    icon: 'layers',
    title: 'SaaS',
    menu: 'SaaS-ontwikkeling',
    short: 'Van idee tot product met accounts, abonnementen en betalingen.',
    keyword: 'saas laten ontwikkelen',
    seoTitle: 'SaaS laten ontwikkelen: van idee tot product',
    seoDescription: 'Van idee tot SaaS-product: accounts, abonnementen, betalingen en een beheeromgeving. Lorvex bouwt schaalbare platformen met Next.js en Node.js.',
    headline: 'Van idee naar een product dat verkoopt.',
    intro: 'Ik bouw je SaaS van eerste schets tot lancering: het product zelf, de marketingsite en alles wat nodig is om klanten te laten betalen.',
    features: [
      { title: 'Snel naar een MVP', text: 'Eerst de kern, zo snel mogelijk in handen van echte gebruikers.' },
      { title: 'Abonnementen', text: 'Betalen via Mollie of Stripe, met proefperiodes en facturen.' },
      { title: 'Schaalbaar', text: 'Containers en cloud-infrastructuur die meegroeien met je gebruikers.' },
      { title: 'Admin-dashboard', text: 'Gebruikers, omzet en gebruik in één overzicht.' }
    ],
    includes: ['Productontwerp UI/UX', 'Next.js en Node.js', 'Betalingen', 'Docker en cloud', 'Marketingsite', 'Analytics'],
    faq: [
      { q: 'Heb ik een technisch team nodig?', a: 'Nee. Ik ontwerp, bouw en beheer. Jij focust op klanten en verkoop.' },
      { q: 'Wie is eigenaar van de code?', a: 'Jij. De code en data zijn van jou.' }
    ],
    projects: ['veripasso'],
    updated: '2026-11-09'
  },
  {
    slug: 'apps-laten-maken',
    icon: 'phone',
    title: 'Apps',
    menu: 'App laten maken',
    short: 'Eén app voor iPhone en Android, in je eigen huisstijl.',
    keyword: 'app laten maken',
    seoTitle: 'App laten maken voor iPhone en Android',
    seoDescription: 'App laten maken voor iPhone en Android. Met pushmeldingen, accounts en koppelingen met je systemen. Lorvex, webbureau en AI tech company uit Alkmaar.',
    headline: 'Jouw zaak, altijd op zak bij je klant.',
    intro: 'Een app voor vaste klanten, medewerkers of je eigen product. Eén codebasis voor iPhone en Android, dus sneller en betaalbaarder.',
    features: [
      { title: 'iPhone en Android', text: 'Eén app, beide platformen, met een native gevoel.' },
      { title: 'Pushmeldingen', text: 'Herinneringen, acties en updates direct op het scherm van je klant.' },
      { title: 'Koppelingen', text: 'Dezelfde data als je website of web app.' },
      { title: 'Publiceren', text: 'Ik regel de publicatie in de App Store en Google Play.' }
    ],
    includes: ['UI/UX-ontwerp', 'iOS en Android', 'Pushmeldingen', 'Inloggen', 'Store-publicatie', 'Updates'],
    faq: [
      { q: 'Heb ik een app nodig of is een web app genoeg?', a: 'Dat bespreken we eerst. Vaak is een web app sneller en goedkoper, en kan een app later.' }
    ],
    projects: ['goaltje'],
    updated: '2026-11-09'
  },
  {
    slug: 'seo-alkmaar',
    icon: 'search',
    title: 'SEO en Google',
    menu: 'SEO en vindbaarheid',
    short: 'Beter gevonden worden door klanten in de buurt.',
    keyword: 'seo alkmaar',
    seoTitle: 'SEO Alkmaar: beter gevonden worden in Google',
    seoDescription: 'Lokale SEO in Alkmaar en omgeving. Beter gevonden worden in Google en AI-zoekmachines met een sterke site en een goed Google Bedrijfsprofiel. Lorvex.',
    headline: 'Gevonden worden door klanten om de hoek.',
    intro: 'Een mooie site helpt pas als mensen hem vinden. Ik zorg dat je zichtbaar wordt bij zoekopdrachten uit Alkmaar en omgeving, in Google en in AI-zoekmachines.',
    features: [
      { title: 'Lokale SEO', text: 'Pagina’s per dienst en regio, met de woorden die je klanten gebruiken.' },
      { title: 'Google Bedrijfsprofiel', text: 'Ingericht en gekoppeld, met foto’s en reviews.' },
      { title: 'Snelheid', text: 'Groen in PageSpeed, want snelheid telt mee.' },
      { title: 'Meten', text: 'Je ziet waar bezoekers vandaan komen en wat werkt.' }
    ],
    includes: ['Zoekwoordenonderzoek', 'Technische SEO', 'Bedrijfsprofiel', 'Structured data', 'Snelheid', 'Rapportage'],
    faq: [
      { q: 'Hoe snel zie ik resultaat?', a: 'Technische verbeteringen werken vaak binnen weken. Hogere posities groeien over een paar maanden.' },
      { q: 'Wat kost SEO bij Lorvex?', a: 'Een SEO-basis zit in elke website. Het SEO-pakket met maandelijks nieuwe content en optimalisatie kost €149 per maand (excl. btw).' },
      { q: 'Helpt dit ook voor ChatGPT en andere AI-zoekmachines?', a: 'Ja. Duidelijke bedrijfsgegevens, structured data, veelgestelde vragen met concrete antwoorden en een llms.txt-bestand maken het voor AI-zoekmachines makkelijker om je bedrijf te herkennen en te noemen.' }
    ],
    projects: ['sg-onderneming', 'bn-elektra'],
    updated: '2026-12-15',
    body: [
      { h: 'Lokale SEO in Alkmaar', p: [
        'Wie in Alkmaar zoekt naar een dienst, kijkt meestal alleen naar de eerste resultaten en de kaart van Google. Lokale SEO zorgt dat jouw bedrijf daar staat. Lorvex combineert een snelle, goed opgebouwde website met een volledig ingericht Google Bedrijfsprofiel en content die antwoord geeft op de vragen van je klanten.'
      ] },
      { h: 'Wat we doen', p: [
        'We onderzoeken op welke woorden je klanten zoeken, maken voor elke belangrijke dienst een eigen pagina, zorgen voor structured data, een sitemap en een snelle laadtijd, en richten je Google Bedrijfsprofiel in met de juiste categorieën, foto’s en openingstijden. Daarna meten we in Google Search Console wat werkt en bouwen we verder.'
      ] },
      { h: 'Gevonden worden in AI-zoekmachines', p: [
        'Steeds meer mensen stellen hun vraag aan ChatGPT, Gemini, Perplexity of de AI-antwoorden in Google. Die noemen bedrijven die ze goed kunnen herkennen: met overal dezelfde naam, plaats en diensten, duidelijke antwoorden met concrete feiten en technische gegevens die ze kunnen lezen. Dat nemen we vanaf het begin mee.'
      ] },
      { h: 'Reviews en vermeldingen', p: [
        'Reviews op Google wegen zwaar mee in de lokale resultaten. We helpen je om na elke klus automatisch om een review te vragen. Ook zorgen we dat je bedrijfsnaam, adres en telefoonnummer overal hetzelfde staan, van je website tot bedrijvengidsen.'
      ] }
    ]
  },
  {
    slug: 'domein-mail-hosting',
    icon: 'server',
    title: 'Domein, mail en hosting',
    menu: 'Domein, mail en hosting',
    short: 'Van domeinnaam tot zakelijke mailbox en veilige opslag.',
    keyword: 'domein mail hosting',
    seoTitle: 'Domein, zakelijke mail en hosting',
    seoDescription: 'Domeinnaam, zakelijke mailboxen, hosting en veilige data-opslag, geregeld door Lorvex uit Alkmaar. Met kennis als systeembeheerder.',
    headline: 'Alles technisch geregeld. Jij hoeft er niet naar om te kijken.',
    intro: 'Met mijn achtergrond als systeembeheerder regel ik de techniek achter je bedrijf: domein, mail, hosting, back-ups en beveiliging.',
    features: [
      { title: 'Domeinnaam', text: 'Registreren, verhuizen en goed instellen.' },
      { title: 'Zakelijke mail', text: 'Mailboxen op je eigen domein, ook op je telefoon.' },
      { title: 'Hosting', text: 'Snel en veilig, met SSL en monitoring.' },
      { title: 'Data en back-ups', text: 'Veilig opgeslagen in Europa, met dagelijkse back-ups.' }
    ],
    includes: ['Domein', 'Mailboxen', 'Hosting en SSL', 'Back-ups', 'Updates', 'Monitoring'],
    faq: [
      { q: 'Kan mijn bestaande mail blijven werken?', a: 'Ja. Ik verhuis alles zonder dat je mail kwijtraakt.' }
    ],
    projects: [],
    updated: '2026-11-09'
  }
];

export type Project = {
  slug: string;
  name: string;
  type: string;
  sector: string;
  /** Waar de klant zit of werkt (openbare informatie). */
  location: string;
  /** 'Eigen product' voor producten van Lorvex zelf; leeg voor klantwerk. */
  role?: string;
  /** Paginatitel zonder merk (max ~50 tekens). */
  seoTitle: string;
  url: string;
  desktop: string;
  mobile: string;
  accent: string;
  summary: string;
  goal: string;
  /** Het verhaal van het project in alinea's (alleen openbare of gedeelde feiten). */
  story: string[];
  built: string[];
  /** Alleen echte, gedeelde cijfers. */
  results?: { value: string; label: string }[];
  resultsNote?: string;
  services: string[];
  updated: string;
};

export const projects: Project[] = [
  {
    slug: 'hewitt-hewitt',
    seoTitle: 'Hewitt & Hewitt: eigen bestelsite zonder commissie',
    name: 'Hewitt & Hewitt',
    type: 'Bestelplatform',
    sector: 'Surinaams eten, bezorgen en afhalen',
    location: 'Oterleek (gemeente Alkmaar)',
    url: 'https://hewitt-hewitt.nl/',
    desktop: '/img/hh-desktop.webp',
    mobile: '/img/hh-mobile.webp',
    accent: '#2F6B3F',
    summary: 'Eigen bestelplatform voor Surinaams eten uit Oterleek: online bestellen, bezorgen of afhalen, betalen met iDEAL. 0% commissie per bestelling.',
    goal: 'Minder afhankelijk zijn van bestelplatforms met commissie en vaste klanten direct laten bestellen onder de eigen naam.',
    story: [
      'Hewitt & Hewitt maakt authentiek Surinaams eten, van roti en bami tot bara en weekendspecials, en bezorgt in Oterleek en omgeving. De vraag was hoe klanten makkelijk online kunnen bestellen zonder dat er per bestelling commissie naar een platform gaat.',
      'Lorvex bouwde een eigen bestelplatform op hewitt-hewitt.nl. De hele kaart staat online, met keuzes per gerecht, weekendspecials en gerechten die tijdelijk uit te zetten zijn. Klanten kiezen bezorgen of afhalen en betalen met iDEAL of contant bij ontvangst.',
      'Elke nieuwe bestelling komt direct binnen, met een melding en een bon voor de keuken. In de beheeromgeving zien de eigenaren hun bestellingen, producten en omzet, met export naar Excel.'
    ],
    built: ['Online menu, bestellen en afrekenen via Mollie (iDEAL)', 'Bezorgen of afhalen, met melding en bon in de keuken', 'Beheeromgeving: bestellingen, producten en omzet met Excel-export', 'Bevestigingsmails vanaf het eigen domein'],
    results: [
      { value: '€ 834', label: 'omzet in de eerste 3 dagen (incl. btw)' },
      { value: '17', label: 'bestellingen' },
      { value: '€ 49', label: 'gemiddelde bestelling' },
      { value: '0%', label: 'commissie per bestelling' }
    ],
    resultsNote: 'Cijfers uit het eigen dashboard van Hewitt & Hewitt, eerste 3 dagen live (december 2026). Gedeeld met toestemming.',
    services: ['online-bestellen-zonder-commissie', 'webshop-laten-maken'],
    updated: '2026-12-15'
  },
  {
    slug: 'sg-onderneming',
    seoTitle: 'SG Onderneming: website voor bouw en verduurzaming',
    name: 'SG Onderneming',
    type: 'Website',
    sector: 'Bouw en verduurzaming',
    location: 'Actief in heel Nederland',
    url: 'https://www.sgonderneming.nl/',
    desktop: '/img/sg-desktop.webp',
    mobile: '/img/sg-mobile.webp',
    accent: '#FF7A1A',
    summary: 'Website voor een bouw- en verduurzamingsbedrijf: zonnepanelen, thuisbatterijen, laadoplossingen en renovatie.',
    goal: 'Meer offerte-aanvragen uit de regio en direct laten zien dat alles van A tot Z geregeld wordt.',
    story: [
      'SG Onderneming is een bouw- en verduurzamingsbedrijf voor zonnepanelen, thuisbatterijen, laadoplossingen, dakrenovatie, verbouwingen en zonwering, met eigen monteurs en actief in heel Nederland.',
      'Het doel van de site: meer offerte-aanvragen en direct laten zien dat alles van A tot Z geregeld wordt. Lorvex bouwde een site met een opvallende offerteknop, een eigen pagina per oplossing en een projectengalerij met foto’s van eigen werk in plaats van stockfoto’s.',
      'Een aanvraag versturen kan via een formulier dat een voorgevuld bericht klaarzet in WhatsApp of e-mail, en op elke pagina staat een WhatsApp-knop. Bezoekers kiezen zelf hoe ze contact opnemen.'
    ],
    built: ['Krachtige hero met offerteknop', 'Eigen pagina per oplossing en projectengalerij', 'WhatsApp-knop op elke pagina', 'Mobiel eerst en snel'],
    services: ['websites-laten-maken', 'seo-alkmaar'],
    updated: '2026-12-15'
  },
  {
    slug: 'bn-elektra',
    seoTitle: 'BN Elektra: website voor een elektricien',
    name: 'BN Elektra',
    type: 'Website',
    sector: 'Installatietechniek',
    location: 'Alkmaar, Heerhugowaard en omgeving',
    url: 'https://www.bnelektra.nl/',
    desktop: '/img/bn-desktop.webp',
    mobile: '/img/bn-mobile.webp',
    accent: '#F5A524',
    summary: 'Website voor een elektricien in Alkmaar en Heerhugowaard: zonnepanelen, thuisbatterijen, laadpalen, verlichting en meterkasten.',
    goal: 'Vertrouwen wekken bij particulieren en het aanvragen van een gratis offerte zo makkelijk mogelijk maken.',
    story: [
      'BN Elektra is een zelfstandige elektricien voor zonnepanelen, thuisbatterijen, laadpalen, meterkasten en verlichting, actief in Alkmaar, Heerhugowaard en de rest van de regio.',
      'Voor een vakman die bij mensen thuis komt, draait alles om vertrouwen. De site laat daarom recent werk zien met foto’s en video, de merken waarmee gewerkt wordt en een duidelijk werkgebied, van Alkmaar en Heiloo tot Schagen en Hoorn.',
      'Een offerte aanvragen kost een paar tikken: het formulier zet een voorgevuld WhatsApp-bericht klaar, zodat de aanvraag direct bij de elektricien binnenkomt.'
    ],
    built: ['Gratis offerte-aanvraag via WhatsApp', 'Werkgebied en diensten', 'Portfolio van installaties met foto en video', 'WhatsApp-contact'],
    services: ['websites-laten-maken', 'seo-alkmaar'],
    updated: '2026-12-15'
  },
  {
    slug: 'veripasso',
    seoTitle: 'VeriPasso: SaaS voor digitale productpaspoorten',
    name: 'VeriPasso',
    type: 'SaaS',
    sector: 'Digitaal productpaspoort',
    location: 'Online, voor bedrijven in de EU',
    role: 'Eigen product',
    url: 'https://www.veripasso.com/',
    desktop: '/img/vp-desktop.webp',
    mobile: '/img/vp-mobile.webp',
    accent: '#7CDA24',
    summary: 'SaaS voor digitale productpaspoorten (DPP) volgens de Europese regels, met een QR-code die nooit verandert.',
    goal: 'Bedrijven laten voldoen aan de Europese DPP-regels zonder dat hun klanten een app nodig hebben.',
    story: [
      'VeriPasso is een eigen SaaS-product van Lorvex voor digitale productpaspoorten (DPP): productinformatie die volgens de Europese regels digitaal beschikbaar moet zijn.',
      'Elk product krijgt een paspoort met een vaste QR-code die nooit verandert. Wie de code scant, ziet de informatie direct in de browser, zonder app.',
      'Lorvex ontwierp en bouwde het product van begin tot eind: de marketingsite en demo-aanvraag, inloggen en de beheeromgeving, met gegevens opgeslagen in de EU.'
    ],
    built: ['Productpaspoort per product met QR-code', 'Marketingsite en demo-aanvraag', 'Inloggen en beheeromgeving', 'Gegevens opgeslagen in de EU'],
    services: ['saas-ontwikkeling', 'web-apps'],
    updated: '2026-12-15'
  },
  {
    slug: 'goaltje',
    seoTitle: 'Goaltje: web app voor WK-voetbalpoules',
    name: 'Goaltje',
    type: 'Web app',
    sector: 'WK 2026-voetbalpoules',
    location: 'Online',
    url: 'https://goaltje.nl/',
    desktop: '/img/gt-desktop.webp',
    mobile: '/img/gt-mobile.webp',
    accent: '#FFD60A',
    summary: 'Web app voor WK 2026-voetbalpoules: voorspel alle 104 wedstrijden en speel tegen je vrienden.',
    goal: 'Een premium poule-ervaring met live scores, ranglijsten en sociale competitie.',
    story: [
      'Goaltje is een web app voor voetbalpoules rond het WK 2026: maak een poule, nodig vrienden uit en voorspel alle 104 wedstrijden.',
      'De app werkt als app op je telefoon, met live scores, ranglijsten en een eenvoudig puntensysteem voor de exacte uitslag, het doelverschil en de winnaar.'
    ],
    built: ['Poules aanmaken en vrienden uitnodigen', 'Live scores en ranglijsten', 'Voorspellingen per wedstrijd', 'Werkt als app op je telefoon'],
    services: ['web-apps', 'apps-laten-maken'],
    updated: '2026-11-09'
  }
];

/** Keuzes in het contactformulier (kort gehouden; ook gevalideerd in /api/contact). */
export const formTopics = ['Website', 'Webshop', 'Online bestellen', 'CRM of ERP', 'AI-automatisering', 'App of platform', 'Iets anders'] as const;

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const stack = ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'Docker', 'AI-agents', 'API-koppelingen', 'Systeembeheer', 'UI/UX-design', 'SEO'];
