// Werkgebied van Lorvex. Eén pagina (/werkgebied) met per plaats een eigen blok, in plaats van
// losse plaatspagina's met dezelfde tekst (Google ziet die als doorway pages).
// Alleen feiten die kloppen: kernen van de gemeente en echte projecten in de buurt.

export type Area = {
  name: string;
  /** Kernen en wijken waar klanten ook op zoeken. */
  kernen: string[];
  text: string[];
  /** Interne links die echt over deze plaats gaan. */
  links?: { href: string; label: string }[];
};

export const areaSlug = (name: string) => name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const areas: Area[] = [
  {
    name: 'Alkmaar',
    kernen: ['Alkmaar', 'Oudorp', 'Koedijk', 'De Rijp', 'Graft', 'Stompetoren', 'Oterleek', 'Schermerhorn', 'Grootschermer'],
    text: [
      'Lorvex zit in Alkmaar. Voor ondernemers in de stad en in de dorpen van de gemeente, zoals De Rijp, Stompetoren en Oterleek, is kennismaken op de zaak meestal zo geregeld.',
      'In Oterleek bouwden we het bestelplatform van Hewitt & Hewitt, dat in de eerste 3 dagen 17 bestellingen opleverde zonder commissie. BN Elektra, een elektricien die in Alkmaar en Heerhugowaard werkt, kreeg een site waarop een offerte aanvragen een paar tikken kost.'
    ],
    links: [
      { href: '/diensten/websites-laten-maken', label: 'Website laten maken in Alkmaar' },
      { href: '/diensten/webshop-laten-maken', label: 'Webshop laten maken in Alkmaar' },
      { href: '/projecten/hewitt-hewitt', label: 'Case: Hewitt & Hewitt' }
    ]
  },
  {
    name: 'Heiloo',
    kernen: ['Heiloo'],
    text: [
      'Heiloo ligt direct ten zuiden van Alkmaar, dus langskomen voor een kennismaking is zo gepland.',
      'Klanten van ondernemers in Heiloo zoeken vaak ook op Alkmaar of Castricum. Een goede site noemt daarom duidelijk in welke plaatsen je werkt, zonder de tekst vol te proppen met plaatsnamen.'
    ]
  },
  {
    name: 'Heerhugowaard',
    kernen: ['Heerhugowaard', 'Dijk en Waard'],
    text: [
      'Heerhugowaard vormt sinds 2022 samen met Langedijk de gemeente Dijk en Waard. Mensen zoeken nog vooral op Heerhugowaard, soms ook op de nieuwe gemeentenaam.',
      'BN Elektra, een van onze klanten, werkt in Alkmaar en Heerhugowaard. Wil je weten waar je op let bij een nieuwe site in Heerhugowaard? Lees het artikel hieronder.'
    ],
    links: [
      { href: '/kennisbank/website-laten-maken-heerhugowaard', label: 'Website laten maken in Heerhugowaard: waar let je op?' },
      { href: '/projecten/bn-elektra', label: 'Case: BN Elektra' }
    ]
  },
  {
    name: 'Langedijk',
    kernen: ['Broek op Langedijk', 'Noord-Scharwoude', 'Zuid-Scharwoude', 'Sint Pancras', 'Oudkarspel'],
    text: [
      'De dorpen van het voormalige Langedijk horen sinds 2022 bij de gemeente Dijk en Waard. Klanten zoeken hier op de dorpsnaam én op Langedijk.',
      'Werk je in meerdere dorpen, noem ze dan op je site bij je werkgebied. Dat helpt bezoekers én Google om te zien dat je in hun buurt werkt.'
    ]
  },
  {
    name: 'Bergen',
    kernen: ['Bergen', 'Bergen aan Zee', 'Egmond aan Zee', 'Egmond-Binnen', 'Egmond aan den Hoef', 'Schoorl', 'Groet'],
    text: [
      'De gemeente Bergen in Noord-Holland trekt veel toeristen naar het dorp, de duinen en de kust. Voor horeca, verhuur en winkels levert online reserveren, bestellen of beschikbaarheid tonen daar direct iets op.',
      'Let op bij je teksten: er ligt ook een Bergen in Limburg. Noem daarom “Bergen NH” of de kern waar je zit.'
    ],
    links: [{ href: '/diensten/online-bestellen-zonder-commissie', label: 'Online bestellen zonder commissie' }]
  },
  {
    name: 'Castricum',
    kernen: ['Castricum', 'Bakkum', 'Akersloot', 'Limmen'],
    text: [
      'Castricum ligt tussen Alkmaar en Beverwijk, met Bakkum, Akersloot en Limmen als kernen van dezelfde gemeente. Kennismaken kan op locatie of via een videogesprek.',
      'BN Elektra werkt ook in Castricum en Akersloot. Zoekopdrachten als “elektricien Limmen” laten zien dat klanten op hun eigen dorp zoeken, dus noem die kernen op je site.'
    ]
  },
  {
    name: 'Schagen',
    kernen: ['Schagen', 'Warmenhuizen', 'Tuitjenhorn', 'Sint Maarten', 'Callantsoog', 'Petten'],
    text: [
      'De gemeente Schagen loopt van Warmenhuizen en Tuitjenhorn tot de kustdorpen Callantsoog en Petten. Kennismaken kan op locatie, telefonisch of via een videogesprek.',
      'Ook hier geldt: klanten zoeken op hun eigen dorp. Een duidelijk werkgebied op je site en een volledig Google Bedrijfsprofiel maken het verschil.'
    ]
  },
  {
    name: 'Hoorn',
    kernen: ['Hoorn', 'Zwaag', 'Blokker'],
    text: [
      'Hoorn is de grootste stad van West-Friesland. Ook hier bouwt Lorvex voor ondernemers die liever één vast aanspreekpunt hebben dan een groot bureau.',
      'Kennismaken kan op locatie of via video. Daarna loopt alles direct met Robert via WhatsApp en telefoon.'
    ]
  },
  {
    name: 'Den Helder',
    kernen: ['Den Helder', 'Julianadorp', 'Huisduinen'],
    text: [
      'Den Helder, met Julianadorp en Huisduinen, ligt in de kop van Noord-Holland. Ook voor ondernemers hier bouwen we websites, webshops en bestelsites.',
      'Kennismaken kan op locatie, telefonisch of via een videogesprek. Je ziet eerst gratis een voorbeeldontwerp, dus je weet wat je krijgt voordat je iets beslist.'
    ]
  },
  {
    name: 'Haarlem',
    kernen: ['Haarlem'],
    text: [
      'Ook voor ondernemers in Haarlem bouwt Lorvex websites, webshops en software op maat. Omdat je alles direct met de bouwer regelt via WhatsApp, telefoon en video, maakt de afstand weinig uit.'
    ]
  },
  {
    name: 'Amsterdam',
    kernen: ['Amsterdam'],
    text: [
      'Voor Amsterdamse ondernemers werken we grotendeels op afstand: kennismaken via video, het voorbeeldontwerp online bekijken en daarna direct contact via WhatsApp en telefoon.'
    ]
  }
];

export const werkgebiedFaq = [
  { q: 'Werkt Lorvex alleen in Alkmaar?', a: 'Nee. Lorvex zit in Alkmaar en werkt voor ondernemers in heel Noord-Holland, van Den Helder en Hoorn tot Haarlem en Amsterdam, en online in de rest van Nederland.' },
  { q: 'Kom je langs voor een kennismaking?', a: 'In Alkmaar en omgeving is langskomen meestal zo geregeld. Verder weg kan kennismaken ook via een videogesprek, telefoon of WhatsApp.' },
  { q: 'Is een webbureau uit de buurt beter?', a: 'Niet per se, maar het helpt. Een bouwer uit de regio kent de plaatsen waar je klanten op zoeken en kan makkelijk langskomen. Belangrijker is dat je direct contact hebt met degene die je site bouwt.' },
  { q: 'Wat kost een website laten maken in mijn plaats?', a: 'Overal hetzelfde: een website van 4 pagina’s kost €350 eenmalig en €25 per maand voor hosting, domein, mail en onderhoud (excl. btw). Alle pakketten staan op de prijzenpagina.' }
];
