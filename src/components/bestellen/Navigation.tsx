'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, LogIn, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { LogoCompact } from '../Logo';
import css from './bestellen.module.css';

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
          aria-label={open ? 'Menu sluiten' : 'Menu openen'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="hoofdmenu" aria-label="Hoofdmenu" data-open={open} onClick={() => setOpen(false)}>
          {links.map(([href, label]) => <a key={href} href={'#'+href}>{label}</a>)}
          <Link className={css.login} href="/inloggen"><LogIn size={16} aria-hidden="true" /> Inloggen</Link>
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
