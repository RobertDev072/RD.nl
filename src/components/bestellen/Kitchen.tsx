'use client';
import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, CirclePercent, WalletCards, Clock3, Gift, Printer, ReceiptText, RefreshCcw, ShoppingBag, Star, Wallet } from 'lucide-react';
import { LogoMark } from '../Logo';
import page from './bestellen.module.css';
import css from './kitchen.module.css';

const views = [
  { title: 'Bestelling', icon: ShoppingBag },
  { title: 'Transactie', icon: Wallet },
  { title: 'Spaarkaart', icon: Gift }
];

const steps = ['Nieuw', 'In bereiding', 'Klaar voor afhalen'];
const buttons = ['Accepteren', 'Klaar voor afhalen', 'Opnieuw proberen'];

const benefits = [
  [CirclePercent,'0% commissie','Op directe bestellingen','voordeel',0],
  [WalletCards,'Online betalen','iDEAL via Mollie','demobon',1],
  [Printer,'Bonprinter','Optioneel te koppelen','demobon',0],
  [Gift,'Spaarprogramma','Voor vaste gasten','demobon',2]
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

  return (
    <div id="demobon" className={css.case+" scroll-mt-24"}>
      <div className={css.label}><LogoMark className="w-6" /><b>Keuken</b><span>Demoversie</span></div>
      <div className={css.switches} role="group" aria-label="Kies een demonstratie">
        {views.map(({ title, icon: Icon }, index) => (
          <button key={title} aria-pressed={view === index} onClick={() => setView(index)}>
            <Icon size={17} /> {title}
          </button>
        ))}
      </div>
      <div key={view} className={css.screen + ' anim-fade-up'}>
        {view === 0 && <>
          <div className={css.receipt}>
            <div className={css.row}><h3>Bon #1042</h3><span aria-live="polite" className={css.badge}>{steps[step]}</span></div>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted"><Clock3 size={16}/> Afhalen om 18.30</p>
            <div className={css.orderLine}><div>2 × Surinaamse roti<p className="text-sm font-normal text-muted">Vega</p></div>€ 33,00</div>
            <div className={css.row}><span className="inline-flex items-center gap-2 text-sm font-medium"><Check size={17} color="#16714a" />Betaald via iDEAL</span><strong>€ 33,00</strong></div>
            <span className={css.printOnly}>Lorvex demonstratie. Geen echte bestelling.</span>
          </div>
          <div className="mt-auto flex gap-2 pt-6">
            <button className={css.action} onClick={() => setStep((step+1)%3)}>{buttons[step]} {step===2 ? <RefreshCcw size={17}/> : <ArrowRight size={17}/>}</button>
            <button className={css.print} aria-label="Demobon afdrukken" title="Demobon afdrukken" onClick={() => window.print()}><Printer size={20}/></button>
          </div>
        </>}
        {view === 1 && <>
          <div className={css.row}><h3>Betaling #1042</h3><Image src="/bestellen/ideal-wero.svg" width={48} height={36} alt="iDEAL | Wero"/></div>
          <div className={css.orderLine}>Betaald door de gast <strong>€ 33,00</strong></div>
          <div className={css.row}>Commissie Lorvex <b>€ 0,00</b></div>
          <p className="my-5 text-sm text-muted">De betaalprovider rekent apart kosten per transactie. Het tarief staat in je eigen contract.</p>
          <button className={css.action} onClick={() => setView(0)}><ReceiptText size={17}/> Bekijk de bon</button>
        </>}
        {view === 2 && <>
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
