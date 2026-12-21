import Link from 'next/link';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { projects, webbureauServices as services } from '@/lib/content';
import { site, waLink, WA_VOORBEELD, CALL_LABEL, WA_LABEL } from '@/lib/site';
import { legal } from '@/lib/legal';
import { areaSlug } from '@/lib/werkgebied';
import { LogoFull, Wordmark } from './Logo';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night-900 text-white">
      <div aria-hidden className="absolute -top-40 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-white/[.07] blur-[120px]" />
      <div className="wrap relative pt-24">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-white/10 pb-16">
          <h2 className="h2 max-w-[14ch] text-white">
            Bel me wanneer je me <span className="script text-[1.15em] text-white/70">nodig</span> hebt.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={waLink(WA_VOORBEELD)} className="btn-light"><MessageCircle size={18} /> {WA_LABEL}</a>
            <a href={site.phoneHref} className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10"><Phone size={16} /> {CALL_LABEL}</a>
            <a href={site.googleReview} target="_blank" rel="noopener" className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10"><Star size={16} /> Beoordeel ons op Google</a>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="block text-white" aria-label="Lorvex, naar de homepage">
              <LogoFull className="h-[46px] w-auto" />
            </Link>
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">
              {site.oneLiner} We bouwen ook webshops, CRM, ERP en AI-automatisering. Heldere pakketten, direct contact met de bouwer.
            </p>
            <ul className="mt-6 grid gap-2.5 text-[14.5px] text-white/80">
              <li className="flex items-center gap-2.5"><MapPin size={15} className="text-white/60" /> {site.city}, {site.region}</li>
              <li><a href={site.instagram} target="_blank" rel="noopener me" className="inline-flex items-center gap-2.5 hover:text-white"><Instagram size={15} className="text-white/60" /> Instagram {site.instagramHandle}</a></li>
              <li><a href={site.googleProfile} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-white"><Star size={15} className="text-white/60" /> Lorvex op Google</a></li>
            </ul>
          </div>
          <FooterCol title="Diensten" items={services.map((s) => ({ href: `/diensten/${s.slug}`, label: s.menu }))} />
          <div className="grid content-start gap-12">
            <FooterCol title="Projecten" items={projects.filter(p => p.slug !== 'hewitt-hewitt').map((p) => ({ href: `/projecten/${p.slug}`, label: p.name }))} />
            <FooterCol title="Werkgebied" items={[{ href: '/werkgebied', label: 'Alle plaatsen' }, ...site.areas.slice(0, 6).map((a) => ({ href: a === 'Alkmaar' ? '/diensten/websites-laten-maken' : `/werkgebied#${areaSlug(a)}`, label: `Website laten maken ${a}` }))]} />
          </div>
          <FooterCol
            title="Lorvex"
            items={[
              { href: '/prijzen', label: 'Prijzen en pakketten' },
              { href: '/contact#voorbeeldontwerp', label: 'Gratis voorbeeldontwerp' },
              { href: '/website-check', label: 'Gratis website-check' },
              { href: '/automatisering', label: 'AI-automatisering demo' },
              { href: '/kennisbank', label: 'Kennisbank' },
              { href: '/over', label: 'Over Lorvex' },
              { href: '/contact', label: 'Contact' },
              { href: '/diensten', label: 'Alle diensten' }
            ]}
          />
        </div>

        <div className="border-t border-white/10 py-8 text-[13px] text-white/60">
          <p className="mb-4">{site.brandLine}. Websites, webshops en software voor ondernemers in {site.areas.join(', ')} en heel {site.region}.</p>
          <div className="flex flex-wrap justify-between gap-4">
            <span>© {new Date().getFullYear()} Lorvex · Webbureau en AI Tech Company · {site.city}</span>
            <span>
              {[legal.address, legal.kvk && `KvK ${legal.kvk}`, legal.btw && `Btw ${legal.btw}`].filter(Boolean).join(' · ')}
              {(legal.address || legal.kvk || legal.btw) && ' · '}
              <a href={`mailto:${legal.email}`} className="hover:text-white">{legal.email}</a> ·{' '}
              <Link href="/privacy" className="hover:text-white">Privacyverklaring</Link>
            </span>
            <span>Websites vanaf €350 excl. btw · Lorvex Bestellen incl. btw</span>
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <div className="wrap -mb-[1.5vw] text-white/[.05]"><Wordmark className="h-auto w-full" title="" /></div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow mb-5 text-white/60">{title}</p>
      <ul className="grid gap-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="group inline-flex items-center gap-1 text-[15px] text-white/80 transition-colors hover:text-white">
              {i.label}<ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
