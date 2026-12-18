import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Inloggen bij Lorvex Bestellen',
  robots: { index: false, follow: false }
};

export const dynamic = 'force-dynamic';

export default function BestellenLogin() {
  const origin = process.env.LORVEX_BESTELLEN_URL;
  let loginUrl: URL | undefined;
  if (origin) {
    try {
      const url = new URL(origin);
      if (url.protocol === 'https:' || (process.env.NODE_ENV === 'development' && url.origin === 'http://localhost:3000')) {
        loginUrl = new URL('/inloggen', url);
      }
    } catch {
      // Show the contact option when the app address has yet to be configured.
    }
  }
  if (loginUrl) redirect(loginUrl.href);

  return (
    <section className="wrap flex min-h-[65vh] flex-col items-start justify-center gap-5 py-32">
      <h1 className="h2">Inloggen bij Lorvex Bestellen</h1>
      <p className="max-w-xl text-muted">Het klantenportaal wordt klaargezet. Neem contact op met Robert als je toegang nodig hebt.</p>
      <Link href="/contact" className="btn-primary">Contact met Robert</Link>
    </section>
  );
}
