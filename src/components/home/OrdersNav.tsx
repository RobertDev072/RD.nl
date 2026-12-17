'use client';

import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { LogoCompact } from '../Logo';
import { requestUrl } from './orders';
import s from './orders.module.css';

const links = [
  ['Zo werkt het', '#werking'],
  ['Klantverhaal', '#klantverhaal'],
  ['Kosten', '#kosten'],
  ['Andere diensten', '#diensten'],
  ['Contact', '/contact']
];

export default function OrdersNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className={s.header}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={s.navbar}>
        <Link href="/" aria-label="Lorvex, naar de homepage" onClick={() => setOpen(false)}>
          <LogoCompact className={s.logo} />
        </Link>
        <Link href={requestUrl} className={s.navCta}>Gratis ontwerp <ArrowUpRight size={17} /></Link>
        <button ref={toggle} type="button" className={s.toggle} aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={open} aria-controls="orders-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="orders-menu" aria-label="Hoofdmenu" data-open={open}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
