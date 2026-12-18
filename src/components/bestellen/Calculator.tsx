'use client';
import { useState } from 'react';
import { bestelPakketten, euro } from '@/lib/pricing';

const format = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

export default function Calculator() {
  const [commission, setCommission] = useState('70');
  const [share, setShare] = useState(50);
  const [orders, setOrders] = useState('10');
  const [website, setWebsite] = useState('0');
  const [keepWebsite, setKeepWebsite] = useState(true);
  const [payment, setPayment] = useState('0.32');
  const [extra, setExtra] = useState('0');
  const [plan, setPlan] = useState(0);
  const selected = bestelPakketten[plan];

  const valid = [commission, orders, website, payment, extra].every(value =>
    value !== '' && Number.isFinite(+value) && +value >= 0 && +value <= 10000000
  ) && Number.isInteger(+orders);
  const remaining = +commission * (1 - share / 100);
  const directFees = +orders * (+payment + +extra);
  const current = +commission + +website;
  const future = remaining + selected.monthly + directFees + (keepWebsite ? +website : 0);
  const difference = Math.round((current - future) * 100) / 100;

  return (
    <div className="rounded-[28px] bg-white p-5 text-ink sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">Vergelijk jouw maandkosten</h3>
      <p className="mt-2 text-sm text-muted">Dit is een voorbeeld. Vervang de bedragen door die van je eigen facturen.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Amount label="Commissie op je platformfactuur (€)" value={commission} change={setCommission} />
        <label className="text-sm font-medium">Welk deel gaat direct bestellen?
          <select className={inputClass} value={share} onChange={event => setShare(+event.target.value)}>
            <option value={0}>Nog geen bestellingen</option>
            <option value={25}>Ongeveer 1 op de 4</option>
            <option value={50}>Ongeveer de helft</option>
            <option value={75}>Ongeveer 3 op de 4</option>
            <option value={100}>Alle bestellingen</option>
          </select>
        </label>
        <Amount label="Online betaalde directe orders per maand" value={orders} change={setOrders} whole />
        <label className="text-sm font-medium">Lorvex-pakket
          <select className={inputClass} value={plan} onChange={event => setPlan(+event.target.value)}>
            {bestelPakketten.map((p, index) => <option key={p.name} value={index}>{p.name} · {euro(p.monthly)} p/m</option>)}
          </select>
        </label>
      </div>
      <details className="my-5 rounded-xl border border-line p-3">
        <summary className="cursor-pointer text-sm font-semibold">Websitekosten, Mollie en andere kosten aanpassen</summary>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Amount label="Huidige website, domein en mail per maand (€)" value={website} change={setWebsite} />
          <Amount label="Mollie per betaling (€)" value={payment} change={setPayment} />
          <Amount label="Extra kosten per directe order (€)" value={extra} change={setExtra} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={keepWebsite} onChange={event => setKeepWebsite(event.target.checked)} /> Ik blijf mijn huidige websitekosten betalen</label>
        </div>
        <p className="mt-3 text-xs text-muted">Tel extra bezorgkosten of korting per directe order mee. Vink je websitekosten alleen uit als je ze echt kunt opzeggen.</p>
      </details>
      <div aria-live="polite">
        {valid ? <>
          <div className="grid gap-3 sm:grid-cols-2">
            <section aria-label="Kosten nu" className="rounded-xl bg-canvas p-4 text-sm">
              <h4 className="font-semibold">Nu</h4>
              <p>Commissie {format.format(+commission)}</p>
              <p>Websitekosten {format.format(+website)}</p>
              <p className="mt-2 text-lg font-semibold">{format.format(current)} p/m</p>
            </section>
            <section aria-label="Kosten met Lorvex" className="rounded-xl bg-canvas p-4 text-sm">
              <h4 className="font-semibold">Met Lorvex</h4>
              <p>Overige commissie {format.format(remaining)}</p>
              <p>Abonnement {format.format(selected.monthly)}</p>
              <p>Betalen en extra kosten {format.format(directFees)}</p>
              <p>Websitekosten die blijven {format.format(keepWebsite ? +website : 0)}</p>
              <p className="mt-2 text-lg font-semibold">{format.format(future)} p/m</p>
            </section>
          </div>
          <p className="mt-4 text-lg font-semibold">{difference === 0 ? 'Je maandkosten blijven gelijk.' : `${format.format(Math.abs(difference))} per maand ${difference > 0 ? 'minder' : 'meer'}`}</p>
          <p className="mt-1 text-sm text-muted">Inrichting {euro(selected.setup)} eenmalig. {difference > 0 && `Bij dit verschil verdien je die terug in circa ${Math.ceil(selected.setup / difference)} betaalde maanden.`}</p>
        </> : <p className="text-sm">Vul geldige bedragen en een heel aantal bestellingen in.</p>}
      </div>
    </div>
  );
}

const inputClass = 'mt-2 block w-full rounded-xl border border-line bg-canvas p-3 text-base';

function Amount({ label, value, change, whole }: { label: string; value: string; change: (value: string) => void; whole?: boolean }) {
  return <label className="text-sm font-medium">{label}
    <input className={inputClass} type="number" step={whole ? '1' : '0.01'} min="0" max="10000000" value={value} onChange={event => change(event.target.value)} />
  </label>;
}
