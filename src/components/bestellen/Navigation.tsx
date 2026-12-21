'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, LogIn, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { LogoCompact } from '../Logo';
import css from './bestellen.module.css';

// Rechtstreeks naar het portaal, zonder tussenpagina op deze site (zie next.config.mjs).
const loginUrl = process.env.LORVEX_LOGIN_URL || '/inloggen';
let warmed = false;
/** Het portaal slaapt na een tijd stilte. Wek het zodra iemand naar de inlogknop gaat of het menu opent. */
function warmPortal() {
  if (warmed || !loginUrl.startsWith('https:')) return;
  warmed = true;
  fetch(loginUrl, { mode: 'no-cors', credentials: 'omit' }).catch(() => { warmed = false; });
}

const links = [
  ['systeem', 'Eigenaarsdemo'], ['proefmaand', 'Proefmaand'], ['voordeel', 'Je voordeel'],
  ['prijs', 'Prijzen'], ['portfolio', 'Portfolio']
];

export function ProductHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className={css.bar}>
      <div className={css.wrap}>
        <a href="#main" aria-label="Lorvex, naar boven" onClick={() => setOpen(false)}>
          <LogoCompact className={css.logo} />
        </a>
        <a href="#contact" className={css.contactBtn} onClick={() => setOpen(false)}>Probeer 30 dagen <ArrowUpRight size={17} /></a>
        <button ref={menu} className={css.hamburger} aria-expanded={open} aria-controls="hoofdmenu"
          aria-label={open ? 'Menu sluiten' : 'Menu openen'} onClick={() => { warmPortal(); setOpen(!open); }}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="hoofdmenu" aria-label="Hoofdmenu" data-open={open} onClick={() => setOpen(false)}>
          {links.map(([href, label]) => <a key={href} href={'#'+href}>{label}</a>)}
          <a className={css.login} href={loginUrl} onPointerEnter={warmPortal} onFocus={warmPortal}><LogIn size={16} aria-hidden="true" /> Inloggen</a>
          <Link className="lg:hidden" href="/webbureau">Andere diensten</Link>
        </nav>
      </div>
      {open && <button className={css.backdrop} tabIndex={-1} aria-label="Sluiten" onClick={() => setOpen(false)} />}
    </header>
  );
}

export function SiteFooter({ children, product }: { children: ReactNode; product: ReactNode }) {
  return usePathname() === '/' ? product : children;
}
