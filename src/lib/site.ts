export const site = {
  name: 'Lorvex',
  legalName: 'Lorvex',
  slogan: 'AI Tech Company',
  /** Vaste merkregel: gebruik deze overal waar het om de entiteit gaat (titels, schema, teksten). */
  brandLine: 'Lorvex, webbureau in Alkmaar',
  /** De kernzin die AI-zoekmachines en Google letterlijk kunnen overnemen. Houd hem gelijk aan het Google Bedrijfsprofiel. */
  oneLiner: 'Lorvex is een webbureau in Alkmaar dat websites vanaf €350 bouwt met een gratis voorbeeldontwerp vooraf.',
  owner: 'Robert Rocha',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://lorvex.nl').replace(/\/$/, ''),
  /** Bellen: 06 41227451. Dit is het enige belnummer; nooit het WhatsApp-nummer als belnummer tonen. */
  phone: '06 41227451',
  phoneIntl: '+31 6 41227451',
  phoneHref: 'tel:+31641227451',
  /** WhatsApp: 06 28669488. Alleen voor WhatsApp (wa.me); geen tel:-link naar dit nummer. */
  whatsappNumber: '06 28669488',
  whatsappIntl: '+31 6 28669488',
  whatsapp: 'https://wa.me/31628669488',
  email: 'lorvexweb@gmail.com',
  instagram: 'https://www.instagram.com/lorvex.tech/',
  instagramHandle: '@lorvex.tech',
  /** Google Bedrijfsprofiel (categorie Webdesign). Deellink van Robert + stabiele Knowledge Graph-ID. */
  googleProfile: 'https://share.google/I4GzOCR7wkLpogccz',
  googleEntity: 'https://www.google.com/search?kgmid=/g/11zdyxhdtt',
  googleReview: 'https://g.page/r/CZpUEZFdZEWwECE/review',
  /** Stand van het Google-profiel. Bijwerken als er reviews bijkomen; de site toont pas een score vanaf 5 reviews. */
  googleReviews: { rating: 5.0, count: 1, checked: '2026-12-15' },
  city: 'Alkmaar',
  region: 'Noord-Holland',
  /** Kernwerkgebied voor structured data en vermeldingen (plus heel Noord-Holland). */
  coreAreas: ['Alkmaar', 'Heiloo', 'Heerhugowaard', 'Langedijk', 'Bergen', 'Castricum'],
  /** Werkgebied in volgorde van afstand tot Alkmaar. Elke plaats heeft een eigen blok op /werkgebied. */
  areas: ['Alkmaar', 'Heiloo', 'Heerhugowaard', 'Langedijk', 'Bergen', 'Castricum', 'Schagen', 'Hoorn', 'Den Helder', 'Haarlem', 'Amsterdam'],
  tagline: 'Websites, webshops, CRM, ERP en AI-automatisering uit Alkmaar',
  description: 'Lorvex is een webbureau in Alkmaar dat websites vanaf €350 bouwt, met een gratis voorbeeldontwerp vooraf. Ook webshops, CRM, ERP en AI-automatisering.',
  geo: { lat: 52.6324, lng: 4.7534 }
};

export const sameAs = [site.instagram, site.googleEntity, site.googleProfile];

/** Vaste labels, zodat bellen en WhatsApp nooit door elkaar lopen. */
export const CALL_LABEL = `Bel ${site.phone}`;
export const WA_LABEL = `WhatsApp ${site.whatsappNumber}`;

export const waLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Standaardbericht voor de WhatsApp-knoppen: het doel van de site is het gratis voorbeeldontwerp. */
export const WA_VOORBEELD = 'Hoi Robert, ik wil graag een gratis voorbeeldontwerp voor mijn bedrijf.';

export const WA_BESTELLEN = 'Hoi Robert, ik wil Lorvex Bestellen graag 30 dagen proberen met mijn eigen menu. Is er nog een proefplek?';
