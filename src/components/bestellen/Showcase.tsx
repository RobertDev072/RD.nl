'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, BatteryFull, Check, Pause, Play, ShoppingBag, Signal, Wifi, X } from 'lucide-react';
import Image from 'next/image';
import { LogoCompact } from '../Logo';
import css from './bestellen.module.css';

export function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button className="btn-primary" onClick={() => {
        dialog.current?.showModal();
        movie.current?.play().catch(() => { /* Native controls blijven beschikbaar. */ });
      }}><Play size={16} fill="currentColor" /> Bekijk de productfilm</button>
      <dialog ref={dialog} className={css.modal} aria-label="Lorvex Bestellen in 16 seconden" data-lenis-prevent=""
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          if (movie.current) { movie.current.pause(); movie.current.currentTime = 0; }
        }}>
        <div className="flex items-center justify-between p-3 pl-5 text-white">
          <LogoCompact className="w-36" />
          <button aria-label="Film sluiten" className="grid size-10 place-items-center rounded-full bg-white/15" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <video ref={movie} controls playsInline preload="none" aria-describedby="filmtekst">
          <source media="(max-width: 600px) and (orientation: portrait)" src="/bestellen/lorvex-mobiel.mp4?v=geluid" type="video/mp4" />
          <source src="/bestellen/lorvex.mp4?v=geluid" type="video/mp4" />
        </video>
        <p id="filmtekst" className="p-5 text-sm text-white/80">Een gast kiest twee porties vegetarische roti en rekent af. De keuken accepteert de bestelling en zet die klaar voor afhalen. Voorbeeld met een fictieve bon.</p>
      </dialog>
    </>
  );
}

export function Showcase() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  return (
    <figure className={css.scene} data-paused={paused} aria-label="Mobiele bestelsite van Hewitt & Hewitt met een voorbeeldbestelling">
      <Image priority unoptimized fill src="/bestellen/keuken.webp" alt="" className="rounded-[inherit] object-cover" />
      <div className={css.device}>
        <div className={css.glass}>
          <div className={css.status} aria-hidden="true">9:41 <span /><Signal fill="currentColor"/><Wifi/><BatteryFull/></div>
          <Image unoptimized priority src="/img/hh-mobile.webp" alt="De mobiele menukaart van Hewitt & Hewitt met roti, bami en bara" width={786} height={1704}/>
          <i />
        </div>
      </div>
      <div className={css.order}>
        <div className={css.bag}><ShoppingBag /></div>
        <div><b>Nieuwe bestelling</b><span>2× Roti Vega <em>€ 33,00</em></span></div>
      </div>
      <div className={css.payment}>
        <Image src="/bestellen/ideal-wero.svg" width={48} height={36} alt="iDEAL | Wero" />
        <div><b>Betaling gelukt</b><span>Afhalen om 18.30</span></div>
        <Check />
      </div>
      <a href="#praktijk" className={css.credit}>Hewitt &amp; Hewitt <ArrowDownRight /></a>
      <button aria-label={paused ? 'Animatie afspelen' : 'Animatie pauzeren'} className={css.pause} onClick={() => setPaused(!paused)}>
        {paused ? <Play fill="currentColor" size={14} /> : <Pause fill="currentColor" size={14} />}
      </button>
    </figure>
  );
}
