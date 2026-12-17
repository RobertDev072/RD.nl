import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, type RefObject } from 'react';
import { ArrowRight, Check, ChefHat, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { menu, amount, requestUrl } from './orders';
import s from './demo.module.css';

type Stage = 'order' | 'kitchen' | 'accepted';
type Cart = Record<string, number>;

export default function OrderDemo({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const [cart, setCart] = useState<Cart>({});
  const [delivery, setDelivery] = useState(false);
  const [stage, setStage] = useState<Stage>('order');
  const title = useRef<HTMLHeadingElement>(null);
  const dishes = menu.filter(item => cart[item.id] > 0);
  const subtotal = dishes.reduce((sum, item) => sum + item.cents * cart[item.id], 0);
  const deliveryFee = delivery && subtotal ? 250 : 0;
  const total = amount(subtotal + deliveryFee);

  function change(id: string, delta: number) {
    setCart(current => ({ ...current, [id]: Math.max(0, (current[id] || 0) + delta) }));
  }

  function go(next: Stage) {
    setStage(next);
    if (next === 'order') {
      setCart({});
      setDelivery(false);
    }
    if (dialog.current?.open) {
      dialog.current.scrollTop = 0;
      title.current?.focus({ preventScroll: true });
    }
  }

  return (
    <dialog ref={dialog} className={s.dialog} data-lenis-prevent="" aria-labelledby="demo-title"
      onClose={() => go('order')} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className={s.inner}>
        <div className={s.top}>
          <span>Demo · {stage === 'order' ? 'Gast' : 'Keuken'}</span>
          <button type="button" aria-label="Demo sluiten" onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        <h2 id="demo-title" ref={title} tabIndex={-1} aria-live="polite">
          {stage === 'order' ? 'Forno Pizzeria' : stage === 'kitchen' ? 'Nieuwe bestelling' : 'Bestelling aangenomen'}
        </h2>
        {stage === 'order' ? (
          <>
            <p>Kies je gerechten en kijk mee in de keuken. Je bestelt en betaalt hier niets.</p>
            <div className={s.tabs} role="group" aria-label="Bestelwijze">
              <button type="button" aria-pressed={!delivery} onClick={() => setDelivery(false)}>Afhalen</button>
              <button type="button" aria-pressed={delivery} onClick={() => setDelivery(true)}>Bezorgen (+ € 2,50)</button>
            </div>
            <ul>
              {menu.map(item => (
                <li key={item.id} className={s.item}>
                  <Image src={`/img/orders/${item.id}.webp`} width={64} height={64} alt="" unoptimized />
                  <div><strong>{item.name}</strong><small>{item.description}</small>{amount(item.cents)}</div>
                  <div className={s.controls}>
                    <button type="button" disabled={!cart[item.id]} aria-label={`Eén ${item.name} minder`} onClick={() => change(item.id, -1)}><Minus size={16} /></button>
                    <span>{cart[item.id] || 0}</span>
                    <button type="button" aria-label={`Eén ${item.name} meer`} onClick={() => change(item.id, 1)}><Plus size={16} /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className={s.total} aria-live="polite">Totaal {deliveryFee > 0 && 'incl. bezorging'} <b>{total}</b></div>
            <button type="button" className={s.action} disabled={!subtotal} onClick={() => go('kitchen')}>
              Stuur testorder naar keuken <ArrowRight size={18} />
            </button>
          </>
        ) : (
          <>
            <p>{stage === 'kitchen' ? 'Je ziet nu de bon zoals die binnenkomt in de keuken. Neem de testorder aan om de gast te informeren.' : 'Je gast ziet nu een bevestiging en weet wanneer het eten klaar is.'}</p>
            <div className={s.ticket}>
              <strong><ChefHat /> #1042 · {delivery ? 'Bezorgen' : 'Afhalen'}</strong>
              {dishes.map(item => <div key={item.id}>{cart[item.id]} × {item.name}<span>{amount(item.cents * cart[item.id])}</span></div>)}
              {delivery && <div>Bezorgkosten<span>{amount(deliveryFee)}</span></div>}
              <div className={s.total}>Totaal<b>{total}</b></div>
            </div>
            {stage === 'kitchen' ? (
              <button type="button" className={s.action} onClick={() => go('accepted')}><Check size={18} /> Bestelling aannemen</button>
            ) : (
              <>
                <p className={s.confirm}>Bericht voor de gast<br /><b>{delivery ? 'We bezorgen je bestelling over 35 minuten.' : 'Je kunt je bestelling over 20 minuten afhalen.'}</b></p>
                <Link className={s.action} href={requestUrl} onClick={() => dialog.current?.close()}>Gratis ontwerp voor mijn zaak <ArrowRight size={18} /></Link>
              </>
            )}
            <button type="button" className={s.retry} onClick={() => go('order')}><RotateCcw size={16} /> Opnieuw proberen</button>
          </>
        )}
      </div>
    </dialog>
  );
}
