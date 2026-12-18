'use client';
import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { ArrowRight, Boxes, Check, Link2, CirclePercent, WalletCards, Clock3, Gift, Printer, ReceiptText, RefreshCcw, ShoppingBag, Star, Wallet } from 'lucide-react';
import Catalog, { initialDishes, type Dish } from './Catalog';
import { LogoMark } from '../Logo';
import page from './bestellen.module.css';
import css from './kitchen.module.css';

const views = [
  { title: 'Bestelling', icon: ShoppingBag },
  { title: 'Transactie', icon: Wallet },
  { title: 'Menu', icon: Boxes },
  { title: 'Spaarkaart', icon: Gift }
];

const steps = ['Nieuw', 'In bereiding', 'Klaar voor afhalen'];
const buttons = ['Accepteren', 'Klaar voor afhalen', 'Opnieuw proberen'];

const benefits = [
  [CirclePercent,'0% commissie','Op directe bestellingen','voordeel',0],
  [WalletCards,'Online betalen','iDEAL via Mollie','demobon',1],
  [Printer,'Bonprinter','Optioneel te koppelen','demobon',0],
  [Gift,'Spaarprogramma','Optionele uitbreiding','demobon',3]
] as const;

export default function Kitchen({ children }: { children: ReactNode }) {
  const [view, setView] = useState(0);
  return (
    <>
      <div className={page.benefits}>
        {benefits.map(([Icon,label,detail,href,target]) => (
          <a key={label} href={'#'+href} onClick={() => setView(target)}><Icon/><span><b>{label}</b><small>{detail}</small></span></a>
        ))}
      </div>
      <section id="systeem" className={page.split+' '+page.block}>
        {children}
        <Dashboard view={view} setView={setView}/>
      </section>
    </>
  );
}

function Dashboard({ view, setView }: { view: number; setView: (index: number) => void }) {
  const [step, setStep] = useState(0);
  const [reward, setReward] = useState(4);
  const [dishes, setDishes] = useState<Dish[]>(initialDishes);
  const [arrived, setArrived] = useState(false);
  const [refund, setRefund] = useState<'idle' | 'confirm' | 'done'>('idle');
  const [connection, setConnection] = useState(true);
  const [notice, setNotice] = useState('');

  function receiveOrder() {
    if (dishes[0].stock < 2) {
      setNotice('Voor deze bestelling heb je minstens twee porties Roti Vega nodig.');
      return;
    }
    setDishes(dishes.map(dish => dish.id === 1 ? { ...dish, stock: dish.stock - 2 } : dish));
    setArrived(true);
    setStep(0);
    setRefund('idle');
    setNotice('Nieuwe demobestelling binnen. Twee porties zijn gereserveerd.');
    void new Audio('/bestellen/bestelling.wav').play().catch(() => undefined);
  }

  return (
    <div id="demobon" className={css.case+" scroll-mt-24"}>
      <div className={css.label}><LogoMark className="w-6" /><b>Eigenaar</b><span>Demoversie</span></div>
      <div className={css.switches} role="group" aria-label="Kies een demonstratie">
        {views.map(({ title, icon: Icon }, index) => (
          <button key={title} aria-pressed={view === index} onClick={() => setView(index)}>
            <Icon size={17} /> {title}
          </button>
        ))}
      </div>
      <div key={view} className={css.screen + ' anim-fade-up'}>
        {view === 0 && !arrived && <>
          <h3>Bestellingen</h3>
          <p className="my-4 text-sm text-muted">Laat een oefenbestelling binnenkomen en volg de bon tot het afhalen.</p>
          <p className="my-3 text-sm text-muted" role="status">{notice}</p>
          <button className={css.action} onClick={receiveOrder}>Ontvang een demobestelling <ArrowRight size={17}/></button>
        </>}
        {view === 0 && arrived && <>
          <div className={css.receipt}>
            <div className={css.row}><h3>Bon #1042</h3><span aria-live="polite" className={css.badge}>{refund === 'done' ? 'Geannuleerd' : steps[step]}</span></div>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Clock3 size={16}/> Afhalen om 18.30</p>
            <div className={css.orderLine}><div>2 × Surinaamse roti<p className="text-sm font-normal text-muted">Vega</p></div>€ 33,00</div>
            <div className={css.row}><span className="inline-flex items-center gap-2 text-sm font-medium"><Check size={17} color="#16714a" />{refund === 'done' ? 'Teruggestort in demo' : 'Betaald via iDEAL'}</span><strong>€ 33,00</strong></div>
            <span className={css.printOnly}>Lorvex demonstratie. Geen echte bestelling.</span>
          </div>
          <div className="mt-auto flex gap-2 pt-6">
            <button className={css.action} onClick={() => {
              if (step < 2 && refund !== 'done') setStep(step + 1);
              else { setArrived(false); setNotice(''); }
            }}>{refund === 'done' ? 'Terug naar bestellingen' : buttons[step]} {step===2 ? <RefreshCcw size={17}/> : <ArrowRight size={17}/>}</button>
            <button className={css.print} aria-label="Demobon afdrukken" title="Demobon afdrukken" onClick={() => window.print()}><Printer size={20}/></button>
          </div>
        </>}
        {view === 1 && <>
          <div className={css.row}><h3>Mollie en betalingen</h3><Image src="/bestellen/ideal-wero.svg" width={48} height={36} alt="iDEAL | Wero"/></div>
          <p className="mt-3 flex items-center gap-2 text-sm" role="status"><Link2 size={16}/> {connection ? 'Demoaccount gekoppeld' : 'Demoaccount ontkoppeld'}</p>
          <button className="mt-2 self-start rounded-lg py-2 text-sm font-medium underline" onClick={() => { setConnection(!connection); if (refund === 'confirm') setRefund('idle'); }}>
            {connection ? 'Test ontkoppelen' : 'Koppel demoaccount'}
          </button>
          {arrived ? <>
            <div className={css.orderLine}>Betaling #1042 <strong>€ 33,00</strong></div>
            <p className="mb-4 text-sm text-muted" role="status">{refund === 'done' ? '€ 33,00 teruggestort in de demo.' : 'Betaald via iDEAL. De gast betaalt op het Mollie-account van de zaak.'}</p>
            {refund === 'confirm' ? <div className="rounded-xl border border-line p-3">
              <p className="mb-3 text-sm">Wil je de order annuleren en € 33,00 terugstorten in de demo?</p>
              <button className={css.action} onClick={() => {
                if (step === 0) setDishes(dishes.map(dish => dish.id === 1 ? { ...dish, stock: dish.stock + 2 } : dish));
                setRefund('done');
              }}>Bevestig demoterugbetaling</button>
              <button className="mt-2 rounded-lg px-2 py-2 text-sm underline" onClick={() => setRefund('idle')}>Annuleren</button>
            </div> : refund !== 'done' && <button className={css.action+' disabled:opacity-40'} disabled={!connection} onClick={() => setRefund('confirm')}>Terugstorting oefenen</button>}
            <button className="mt-3 self-start rounded-lg py-2 text-sm underline" onClick={() => setView(0)}><ReceiptText size={17} className="mr-1 inline"/> Bekijk de bon</button>
          </> : <p className="my-5 text-sm text-muted">Ontvang eerst een demobestelling om een terugstorting te oefenen.</p>}
        </>}
        {view === 2 && <Catalog dishes={dishes} setDishes={setDishes}/>}
        {view === 3 && <>
          <div className={css.row}><h3>Sparen voor een drankje</h3><Gift size={26}/></div>
          <p className="mt-2 text-sm text-muted">Voorbeeld van een optioneel spaarprogramma</p>
          <div className={css.stamps}>{[1,2,3,4,5].map(i => <Star aria-hidden key={i} data-full={reward>=i} />)}</div>
          <p className="mb-5 text-base" aria-live="polite">{reward===5 ? 'Kaart vol! De gast krijgt een gratis drankje.' : 'Nog één bestelling voor een gratis drankje.'}</p>
          <button className={css.action} onClick={() => setReward(reward===5 ? 4 : 5)}>{reward===5 ? 'Opnieuw proberen' : 'Geef een stempel'} <Star size={16}/></button>
        </>}
      </div>
    </div>
  );
}
