import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { LogoCompact } from '../Logo';
import { site, waLink, WA_BESTELLEN } from '@/lib/site';
import { legal } from '@/lib/legal';
import css from './bestellen.module.css';

export default function ProductFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-night text-white">
      <div className={css.wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8 py-20">
          <div>
            <h2 className={css.heading}>Hoe werkt dit<br />voor jouw zaak?</h2>
            <p className="mt-5 max-w-md text-lg text-white/75">Stuur Robert je website of een foto van je kaart. Robert bespreekt met je welk pakket past en of er een proefplek beschikbaar is.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn-light" href={waLink(WA_BESTELLEN)}><MessageCircle size={18} /> Vraag je proefmaand aan</a>
            <a href={site.phoneHref} className="btn border border-white/40 hover:bg-white/10"><Phone size={17} />{site.phone}</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-7 border-t border-white/20 py-9">
          <a href="#main" aria-label="Naar boven"><LogoCompact className="w-44" /></a>
          <nav aria-label="Over Lorvex" className="flex flex-wrap gap-5 text-sm">
            <Link href="/webbureau" className="inline-flex items-center gap-1">Andere diensten <ArrowUpRight size={15}/></Link>
            <Link href="/diensten/websites-laten-maken">Website laten maken in Alkmaar</Link>
            <Link href="/kennisbank">Kennisbank</Link>
            <Link href="/over">Over Lorvex</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link>
            <a href={'mailto:' + site.email}>{site.email}</a>
          </nav>
        </div>
        <p className="pb-9 text-sm text-white/70">{['© ' + new Date().getFullYear() + ' Lorvex', legal.address || site.city, legal.kvk && 'KvK ' + legal.kvk, legal.btw && 'Btw ' + legal.btw].filter(Boolean).join(' · ')}</p>
      </div>
    </footer>
  );
}
