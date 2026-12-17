'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowDown, BatteryFull, Bike, Check, Clock3, Menu, Play, Plus, ShoppingBag, Signal, Store, Wifi } from 'lucide-react';
import { amount, menu } from './orders';
import OrderDemo from './OrderDemo';
import s from './orders.module.css';

// A single button opens the full demo. The preview itself has no nested controls.
function PhonePreview() {
  const total = amount(menu[0].cents + menu[1].cents);
  return (
    <span aria-hidden className={s.device}>
      <span className={s.screen}>
        <span className={s.cover}>
          <span className={s.status}>9:41 <Signal /><Wifi /><BatteryFull /></span>
          <span className={s.brand}>Forno<span>.</span></span>
          <Menu className={s.hamburger} />
        </span>
        <span className={s.info}><b>Forno Pizzeria</b><span><i /> Open <Clock3 /> 20 – 30 min</span></span>
        <span className={s.method}><span><Store /> Afhalen</span><span><Bike /> Bezorgen</span></span>
        <strong className={s.popular}>Populair</strong>
        {menu.map(item => (
          <span key={item.id} className={s.product}>
            <Image src={`/img/orders/${item.id}.webp`} alt="" width={100} height={100} unoptimized />
            <span>{item.name}<small>{amount(item.cents)}</small></span>
            <Plus />
          </span>
        ))}
        <span className={s.basket}><ShoppingBag /> Bekijk mandje <strong>{total}</strong></span>
      </span>
      <span className={s.toast}>
        <span><Check strokeWidth={2.6} /></span>
        <span>Nieuwe bestelling<small>#1042 · Afhalen · {total}</small></span>
      </span>
    </span>
  );
}

export default function OrdersHero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => dialog.current?.showModal();
  return (
    <section className={s.hero} aria-labelledby="orders-title">
      <Image className={s.table} src="/img/orders/table.webp" width={1984} height={793} alt="" priority unoptimized />
      <div className={s.copy}>
        <p className={s.label}>Lorvex Orders</p>
        <h1 id="orders-title">Jouw restaurant.<br /><em>Jouw bestelsite.</em></h1>
        <p>Laat gasten direct bestellen op je eigen website. Zij kiezen voor afhalen of bezorgen. Jij betaalt <strong>0% commissie</strong> aan Lorvex.</p>
        <div className={s.actions}>
          <button type="button" className={s.primary} aria-haspopup="dialog" onClick={open}>
            <Play size={16} fill="currentColor" /> Probeer de demo
          </button>
          <a className={s.secondary} href="#werking">Zo werkt het <ArrowDown size={17} /></a>
        </div>
      </div>
      <button className={s.preview} type="button" aria-label="Open de besteldemo van Forno Pizzeria" aria-haspopup="dialog" onClick={open}>
        <PhonePreview />
      </button>
      <OrderDemo dialog={dialog} />
    </section>
  );
}
