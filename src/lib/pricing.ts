// Prijzen en pakketten van Lorvex. Eén bron voor /prijzen, FAQ, llms.txt en structured data.
// Bureaupakketten excl. btw, Lorvex Bestellen incl. btw. Wijzig prijzen alleen hier.

export type Plan = {
  slug: string;
  name: string;
  for: string;
  /** Dienstpagina (slug in content.ts) waar dit pakket bij hoort. */
  service: string;
  setup: number;          // eenmalig, bouw
  setupFrom?: boolean;    // "vanaf"-prijs (maatwerk)
  monthly: number;        // per maand: hosting, domein, mail, onderhoud
  monthlyFrom?: boolean;
  highlight?: boolean;
  build: string[];        // wat er gebouwd wordt
  care: string[];         // wat het maandbedrag dekt
};

export const PRICE_FROM = 350;
export const MONTHLY_FROM = 25;
/** AI-assistent voor WhatsApp en afspraken (uitbreiding), per maand. */
export const AI_ASSISTANT_FROM = 99;
export const VAT_NOTE = 'Alle prijzen zijn exclusief btw.';

export const plans: Plan[] = [
  {
    slug: 'start',
    name: 'Start',
    for: 'Zzp’ers en kleine zaken die professioneel online willen staan.',
    service: 'websites-laten-maken',
    setup: 350,
    monthly: 25,
    build: ['Website van 4 pagina’s (bijv. home, diensten, over, contact)', 'Ontwerp in je eigen huisstijl', 'Mobielvriendelijk en snel', 'WhatsApp- en belknop', 'Basis-SEO en Google Bedrijfsprofiel gekoppeld'],
    care: ['Hosting, SSL-certificaat en .nl-domein', '1 zakelijke mailbox', 'Dagelijkse back-ups en updates', '30 minuten kleine wijzigingen per maand']
  },
  {
    slug: 'groei',
    name: 'Groei',
    for: 'Ondernemers die meer aanvragen uit Google willen halen.',
    service: 'websites-laten-maken',
    setup: 750,
    monthly: 49,
    highlight: true,
    build: ['Website tot 8 pagina’s', 'Online afspraken of offerte-aanvragen', 'Lokale SEO voor jouw plaats en branche', 'Reviews en projecten op de site', 'Statistieken zonder cookies'],
    care: ['Alles uit Start', '3 zakelijke mailboxen', '1 uur wijzigingen per maand', 'Maandelijks kort rapport: bezoekers en aanvragen']
  },
  {
    slug: 'webshop',
    name: 'Webshop',
    for: 'Winkels en merken die online willen verkopen.',
    service: 'webshop-laten-maken',
    setup: 1495,
    monthly: 79,
    build: ['Webshop tot 100 producten', 'Betalen met iDEAL en creditcard (Mollie)', 'Verzend- en afhaalopties', 'Voorraad, bestellingen en omzet zelf beheren', 'Bevestigingsmails vanaf je eigen domein'],
    care: ['Alles uit Groei', '5 zakelijke mailboxen', '2 uur wijzigingen per maand', 'Monitoring van betalingen en bestellingen']
  },
  {
    slug: 'pro-webshop',
    name: 'Pro webshop op maat',
    for: 'Voor grotere webshops en bestelplatforms met maatwerkkoppelingen.',
    service: 'webshop-laten-maken',
    setup: 2495,
    setupFrom: true,
    monthly: 129,
    build: ['Onbeperkt producten en categorieën', 'Koppelingen met boekhouding, voorraad of kassasysteem', 'Bezorgen en afhalen met melding in de keuken', 'Kortingscodes, accounts en terugkerende klanten', 'Eigen beheeromgeving met Excel-export'],
    care: ['Alles uit Webshop', '10 zakelijke mailboxen', '4 uur doorontwikkeling per maand', 'Voorrang bij storingen']
  },
  {
    slug: 'crm',
    name: 'CRM op maat',
    for: 'Bedrijven die klanten, offertes en opvolging op één plek willen.',
    service: 'crm-systeem-op-maat',
    setup: 2950,
    setupFrom: true,
    monthly: 149,
    monthlyFrom: true,
    build: ['Klanten, contactmomenten en offertes in één systeem', 'Accounts en rollen voor je team', 'Koppeling met je website, mail en WhatsApp', 'Automatische herinneringen en opvolging', 'Overzicht van omzet en pipeline'],
    care: ['Veilige hosting in de EU met dagelijkse back-ups', 'Onderhoud en beveiligingsupdates', '4 uur doorontwikkeling per maand', 'Support op werkdagen']
  },
  {
    slug: 'erp',
    name: 'ERP en bedrijfssystemen',
    for: 'Bedrijven die processen van offerte tot factuur willen automatiseren.',
    service: 'erp-systeem-op-maat',
    setup: 5950,
    setupFrom: true,
    monthly: 249,
    monthlyFrom: true,
    build: ['Systeem rond jouw processen: planning, voorraad, inkoop, facturatie', 'Koppelingen met boekhouding en bestaande software', 'Dashboards en rapportages', 'AI-automatisering waar dat tijd bespaart', 'Gefaseerde oplevering, eerst het belangrijkste deel'],
    care: ['Hosting, back-ups en beveiliging', 'Onderhoud en updates', '8 uur doorontwikkeling per maand', 'Vast aanspreekpunt en voorrang']
  }
];

export const addons: { name: string; price: string }[] = [
  { name: 'Extra pagina', price: '€ 75 eenmalig' },
  { name: 'Extra zakelijke mailbox', price: '€ 5 per maand' },
  { name: 'SEO-pakket: maandelijks content en optimalisatie', price: '€ 149 per maand' },
  { name: 'AI-assistent voor WhatsApp en afspraken', price: `vanaf € ${AI_ASSISTANT_FROM} per maand` },
  { name: 'Teksten schrijven per pagina', price: '€ 50 per pagina' }
];

export const pricingTerms: string[] = [
  'Je betaalt de bouw eenmalig: de helft bij akkoord, de rest bij livegang.',
  'Het maandbedrag dekt hosting, domein, mail, back-ups, updates en onderhoud. Je hoeft zelf niets te regelen.',
  'Maandelijks opzegbaar na de eerste 12 maanden. Daarvoor geldt een minimale looptijd van 12 maanden.',
  'Stop je, dan zetten we je domein en website kosteloos over naar jou of je nieuwe partij.',
  'Eerst zien, dan beslissen: je krijgt een gratis voorbeeldontwerp voordat je iets betaalt.'
];

export const euro = (n: number) => `€ ${n.toLocaleString('nl-NL')}`;

export const getPlan = (slug: string) => plans.find((p) => p.slug === slug);
/** Prijsregel in gewone taal, bijv. "vanaf € 2.950 eenmalig + vanaf € 149 per maand". */
export const priceLine = (p: Plan) =>
  `${p.setupFrom ? 'vanaf ' : ''}${euro(p.setup)} eenmalig + ${p.monthlyFrom ? 'vanaf ' : ''}${euro(p.monthly)} per maand`;

// Alleen Lorvex Bestellen werkt met prijzen inclusief btw en eigen hosting van de zaak.
export const bestellen = {
  setup: 1000,
  terms: 4,
  monthly: 49,
  extras: 'Hosting, domein, mail en transactiekosten betaal je apart aan je eigen aanbieders.'
};

export const bestelPrijs = `Lorvex Bestellen kost ${euro(bestellen.setup)} eenmalig. Je kunt ook in ${bestellen.terms} termijnen van ${euro(bestellen.setup / bestellen.terms)} betalen. Onderhoud en ondersteuning kosten ${euro(bestellen.monthly)} per maand. Beide bedragen zijn inclusief btw. ${bestellen.extras}`;
