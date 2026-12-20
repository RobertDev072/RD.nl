'use client';
import { useId, useRef } from 'react';
import { ArrowDownRight, Play, X } from 'lucide-react';
import Image from 'next/image';
import { LogoCompact } from '../Logo';
import css from './bestellen.module.css';

export function Showreel({ campaign = false }: { campaign?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const descriptionId = useId();
  const close = () => dialog.current?.close();

  function play() {
    dialog.current?.showModal();
    // Mobiel kan draaien tussen twee keer afspelen. Kies de bron pas bij de klik.
    const vertical = window.matchMedia('(orientation: portrait)').matches;
    const player = movie.current;
    if (!player) return;
    player.src = campaign
      ? (vertical ? '/bestellen/lorvex-verticaal.mp4' : '/bestellen/lorvex-breed.mp4')
      : (vertical ? '/bestellen/lorvex-mobiel.mp4?v=geluid' : '/bestellen/lorvex.mp4?v=geluid');
    player.play().catch(() => { /* De bediening van de browser blijft beschikbaar. */ });
  }

  return (
    <>
      {campaign ? (
        <button id="film" type="button" className={css.scene} onClick={play} aria-haspopup="dialog"
          aria-label="Bekijk de film over Lorvex Bestellen, 20 seconden">
          <span className={css.stamp}>0%<small>commissie</small></span>
          <svg aria-hidden="true" viewBox="0 0 600 560" className={css.sparkles} fill="currentColor">
            <path d="M491 43Q494 85 526 87Q494 89 491 131Q488 89 456 87Q488 85 491 43Z"/>
            <path d="M534 110Q536 131 552 132Q536 133 534 154Q532 133 516 132Q532 131 534 110Z"/>
            <path d="M85 210Q87 238 109 240Q87 242 85 270Q83 242 61 240Q83 238 85 210Z"/>
            <path d="M504 343Q507 375 532 376Q507 377 504 409Q501 377 476 376Q501 375 504 343Z"/>
          </svg>
          <Image unoptimized priority src="/bestellen/lorvex-tas.webp" alt="" width={1600} height={1600} className={css.mascot} />
          <span className={css.watch}><Play size={17} fill="currentColor" /> Bekijk de film <span>0:20</span></span>
        </button>
      ) : (
        <button type="button" className="btn-ghost mt-6" onClick={play} aria-haspopup="dialog">
          <Play size={16} fill="currentColor" /> Bekijk de productfilm <span className="text-muted">0:16</span>
        </button>
      )}
      <dialog ref={dialog} className={css.modal} aria-label={campaign ? 'Lorvex Bestellen in 20 seconden' : 'Productfilm van 16 seconden'}
        data-lenis-prevent="" onClick={e => { if (e.target === e.currentTarget) close(); }}
        onClose={() => {
          movie.current?.pause();
          movie.current?.removeAttribute('src');
          movie.current?.load();
        }}>
        <div className="flex items-center justify-between p-3 pl-5 text-white">
          <LogoCompact className="w-36" />
          <button type="button" aria-label="Film sluiten" className="grid size-10 place-items-center rounded-full bg-white/15" onClick={close}><X size={20} /></button>
        </div>
        <video ref={movie} controls playsInline preload="none" aria-describedby={descriptionId} />
        <div className={css.caption}>
          <p id={descriptionId} className={campaign ? css.transcript : undefined}>{campaign
            ? 'Vaste gasten bestellen via je eigen menukaart. De bestelling komt direct binnen in de keuken. Lorvex rekent 0% commissie. Je betaalt de inrichting, je abonnement en de transactiekosten van Mollie.'
            : 'Een gast kiest twee porties vegetarische roti en rekent af. De keuken accepteert de bestelling en zet die klaar voor afhalen. Voorbeeld met een fictieve bon.'}</p>
          {campaign && <a className="btn-light" href="#proefmaand" onClick={close}>Probeer 30 dagen <ArrowDownRight size={17} /></a>}
        </div>
      </dialog>
    </>
  );
}
