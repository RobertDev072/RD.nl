import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/site';

export const metadata: Metadata = { title: 'Pagina niet gevonden', robots: { index: false, follow: true } };

const links = [
  { href: '/diensten/websites-laten-maken', label: 'Website laten maken in Alkmaar' },
  { href: '/diensten/webshop-laten-maken', label: 'Webshop laten maken' },
  { href: '/prijzen', label: 'Prijzen en pakketten' },
  { href: '/projecten', label: 'Projecten' },
  { href: '/kennisbank', label: 'Kennisbank' },
  { href: '/contact#voorbeeldontwerp', label: 'Gratis voorbeeldontwerp aanvragen' }
];

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col items-start justify-center gap-6 pb-24 pt-28">
      <p className="eyebrow">404</p>
      <h1 className="display text-[clamp(56px,9vw,140px)]">Deze pagina bestaat <span className="script text-[1.1em]">niet</span>.</h1>
      <p className="lead max-w-[52ch]">De link klopt niet meer of er zit een typfout in. Misschien zoek je een van deze pagina’s:</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex items-center gap-2 text-[16px] font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{l.label} <ArrowRight size={15} /></Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Terug naar home</Link>
        <a href={waLink('Hoi Robert, ik kon een pagina op lorvex.nl niet vinden.')} className="btn-ghost"><MessageCircle size={17} /> Vraag het Robert</a>
      </div>
    </section>
  );
}
