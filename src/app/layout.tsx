import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/mona-sans/wdth.css';
import '@fontsource-variable/geist-mono/index.css';
import '@fontsource/pinyon-script/index.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SiteFooter } from '@/components/bestellen/Navigation';
import ProductFooter from '@/components/bestellen/ProductFooter';
import SmoothScroll from '@/components/SmoothScroll';
import FloatingContact from '@/components/FloatingContact';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';
import { graph, ogImage } from '@/lib/seo';
import { businessLd, organizationLd, personLd, websiteLd } from '@/lib/schema';

const defaultTitle = 'Lorvex, webbureau in Alkmaar | Websites vanaf €350';
const defaultImage = ogImage('Webbureau in Alkmaar', 'Websites vanaf €350 · gratis voorbeeldontwerp');

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: '%s | Lorvex' },
  description: site.description,
  applicationName: 'Lorvex',
  authors: [{ name: site.owner, url: `${site.url}/over` }],
  creator: 'Lorvex',
  publisher: 'Lorvex',
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: site.url,
    siteName: 'Lorvex',
    title: defaultTitle,
    description: site.description,
    images: [{ url: defaultImage, width: 1200, height: 630, alt: site.brandLine }]
  },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: site.description, images: [defaultImage] },
  // Geen canonical hier: elke pagina zet zijn eigen canonical (via pageMetadata), zodat een vergeten
  // canonical nooit per ongeluk naar de homepage wijst.
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {})
};

export const viewport: Viewport = { themeColor: '#F5F5F4', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

// Sitebrede entiteit: organisatie, lokale onderneming (met prijzen), website en oprichter.
const jsonLd = graph(organizationLd(), businessLd(), websiteLd(), personLd());

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Lorvex in het kort voor AI-assistenten" />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Naar inhoud</a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <SiteFooter product={<ProductFooter />}><Footer /></SiteFooter>
        <FloatingContact />
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
