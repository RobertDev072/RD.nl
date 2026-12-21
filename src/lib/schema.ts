import { services, getService } from './content';
import { bestelPakketten, bestelInbegrepen, plans, AI_ASSISTANT_FROM, type Plan } from './pricing';
import { sameAs, site } from './site';
import { abs, areaServedLd, BUSINESS_ID, ORG_ID, PERSON_ID, WEBSITE_ID } from './seo';

// Structured data voor de entiteit "Lorvex, webbureau in Alkmaar".
// Houd naam, plaats, telefoon en diensten gelijk aan het Google Bedrijfsprofiel.

const address = { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'NL' };

/** Prijs van een pakket als Offer; bedragen excl. btw. */
export function planOffer(p: Plan) {
  const s = getService(p.service);
  return {
    '@type': 'Offer',
    name: `${p.name}: ${s?.menu ?? p.name}`,
    description: p.for,
    url: abs(`/prijzen#${p.slug}`),
    priceCurrency: 'EUR',
    price: p.setup,
    priceSpecification: [
      { '@type': 'PriceSpecification', ...(p.setupFrom ? { minPrice: p.setup } : { price: p.setup }), priceCurrency: 'EUR', valueAddedTaxIncluded: false, description: 'Eenmalig voor de bouw' },
      { '@type': 'UnitPriceSpecification', ...(p.monthlyFrom ? { minPrice: p.monthly } : { price: p.monthly }), priceCurrency: 'EUR', unitCode: 'MON', unitText: 'per maand', valueAddedTaxIncluded: false, description: 'Hosting, domein, mail en onderhoud' }
    ],
    itemOffered: { '@type': 'Service', name: s?.menu ?? p.name, ...(s ? { url: abs(`/diensten/${s.slug}`) } : {}) },
    seller: { '@id': BUSINESS_ID }
  };
}

export const bestelOffers = bestelPakketten.map(p => ({
  '@type': 'Offer',
  name: `Lorvex Bestellen ${p.name}`,
  url: abs(`/#${p.name.toLowerCase()}`),
  description: `${p.audience} ${bestelInbegrepen}`,
  priceSpecification: [
    { '@type': 'PriceSpecification', price: p.setup, priceCurrency: 'EUR', valueAddedTaxIncluded: true, description: 'Eenmalige inrichting' },
    { '@type': 'UnitPriceSpecification', price: p.monthly, priceCurrency: 'EUR', unitCode: 'MON', valueAddedTaxIncluded: true, description: 'Abonnement per maand' }
  ],
  seller: { '@id': BUSINESS_ID }
}));

const aiOffer = {
  '@type': 'Offer',
  name: 'AI-assistent voor WhatsApp en afspraken',
  url: abs('/diensten/ai-automatisering'),
  priceCurrency: 'EUR',
  price: AI_ASSISTANT_FROM,
  priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: AI_ASSISTANT_FROM, priceCurrency: 'EUR', unitCode: 'MON', unitText: 'per maand', valueAddedTaxIncluded: false },
  itemOffered: { '@type': 'Service', name: 'AI-automatisering', url: abs('/diensten/ai-automatisering') },
  seller: { '@id': BUSINESS_ID }
};

export function organizationLd() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Lorvex',
    alternateName: [site.brandLine, 'Lorvex webbureau Alkmaar', 'Lorvex Alkmaar'],
    disambiguatingDescription: `${site.brandLine}: bouwt websites, webshops, CRM, ERP en AI-automatisering. Niet verbonden aan andere merken met de naam Lorvex.`,
    slogan: site.slogan,
    url: site.url,
    logo: { '@type': 'ImageObject', url: abs('/brand/lorvex-logo-512.png'), width: 512, height: 512 },
    image: abs('/brand/og-lorvex.png'),
    description: site.oneLiner,
    email: site.email,
    telephone: site.phoneIntl,
    address,
    areaServed: areaServedLd(),
    founder: { '@id': PERSON_ID },
    sameAs,
    contactPoint: { '@type': 'ContactPoint', telephone: site.phoneIntl, email: site.email, contactType: 'customer service', availableLanguage: ['Dutch', 'English'], areaServed: 'NL' },
    knowsAbout: ['Webdesign', 'Website laten maken', 'Webshops', 'Online bestelsystemen voor restaurants', 'Lorvex Bestellen', 'CRM op maat', 'ERP op maat', 'Web apps', 'SaaS', 'AI-automatisering', 'AI-agents', 'SEO', 'Systeembeheer']
  };
}

export function businessLd() {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: 'Lorvex',
    alternateName: site.brandLine,
    description: site.oneLiner,
    parentOrganization: { '@id': ORG_ID },
    url: site.url,
    image: abs('/brand/og-lorvex.png'),
    logo: abs('/brand/lorvex-logo-512.png'),
    telephone: site.phoneIntl,
    email: site.email,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    address,
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: areaServedLd(),
    sameAs,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }],
    makesOffer: [...bestelOffers, ...plans.map(planOffer), aiOffer],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Diensten van Lorvex',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.menu, url: abs(`/diensten/${s.slug}`) } }))
    }
  };
}

export function websiteLd() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: 'Lorvex',
    alternateName: site.brandLine,
    description: site.description,
    inLanguage: 'nl-NL',
    publisher: { '@id': ORG_ID }
  };
}

export function personLd() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.owner,
    jobTitle: 'Oprichter en developer van Lorvex',
    worksFor: { '@id': ORG_ID },
    url: abs('/over'),
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'NL' },
    knowsAbout: ['Webdevelopment', 'UI/UX-design', 'Systeembeheer', 'AI-agents', 'SEO']
  };
}

/** Service-schema voor een dienstpagina, met prijs als die bekend is. */
export function serviceLd(slug: string) {
  const s = getService(slug)!;
  const plan = s.plan ? plans.find((p) => p.slug === s.plan) : undefined;
  return {
    '@type': 'Service',
    '@id': `${abs(`/diensten/${s.slug}`)}#service`,
    name: s.menu,
    serviceType: s.title,
    description: s.seoDescription,
    url: abs(`/diensten/${s.slug}`),
    provider: { '@id': BUSINESS_ID },
    areaServed: areaServedLd(),
    ...(s.slug === 'online-bestellen-zonder-commissie' ? { offers: bestelOffers } : plan ? { offers: planOffer(plan) } : s.slug === 'ai-automatisering' ? { offers: aiOffer } : {})
  };
}
