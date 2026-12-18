'use client';
import { useState } from 'react';
import { bestelInbegrepen, bestelInrichting, bestelPakketten, euro } from '@/lib/pricing';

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
  const mollieFees = +orders * +payment;
  const extraCosts = +orders * +extra;
  const continuingWebsite = keepWebsite ? +website : 0;
  const current = +commission + +website;
  const future = remaining + selected.monthly + mollieFees + extraCosts + continuingWebsite;
  const difference = Math.round((current - future) * 100) / 100;

  return (
    <div className="rounded-[28px] bg-white p-5 text-ink sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">Jouw pakketprijs</h3>
      <div className="mt-4">
        <label className="text-sm font-medium">Lorvex-pakket
          <select className={inputClass} value={plan} onChange={event => setPlan(+event.target.value)}>
            {bestelPakketten.map((p, index) => <option key={p.name} value={index}>{p.name} · {euro(p.monthly)} p/m</option>)}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-4 rounded-xl bg-canvas p-4 text-sm">
        <p><strong>Eerst de inrichting.</strong> {bestelInrichting(selected)}.</p>
        <p className="mt-2"><strong>Daarna {euro(selected.monthly)} per maand</strong> zodra de inrichting volledig betaald is.</p>
        <p className="mt-3 text-muted">Inclusief btw. {bestelInbegrepen} Lorvex rekent 0% commissie.</p>
      </div>
      <details className="mt-5 rounded-xl border border-line p-4">
        <summary className="cursor-pointer text-sm font-semibold">Vergelijk met je huidige bestelkosten</summary>
        <p className="mt-3 text-sm text-muted">Gebruik de bedragen van je eigen facturen. Reken met hetzelfde aantal bestellingen en dezelfde btw-basis.</p>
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
        </div>
        <details className="my-5 rounded-xl border border-line p-3">
          <summary className="cursor-pointer text-sm font-semibold">Mollie, bestaande website en andere kosten</summary>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Amount label="Bestaande websitekosten bij een andere aanbieder (€)" value={website} change={setWebsite} />
            <Amount label="Mollie per betaling (€)" value={payment} change={setPayment} />
            <Amount label="Extra kosten per directe order (€)" value={extra} change={setExtra} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={keepWebsite} onChange={event => setKeepWebsite(event.target.checked)} /> Ik blijf mijn huidige websitekosten betalen</label>
          </div>
          <p className="mt-3 text-xs text-muted">Tel extra bezorgkosten of korting per directe order mee. Vink je websitekosten alleen uit als je ze echt kunt opzeggen.</p>
        </details>
        <div aria-live="polite">
          {valid ? <>
            <div className="grid gap-3 sm:grid-cols-2">
              <section aria-labelledby="kosten-nu" className="rounded-xl bg-canvas p-4 text-sm">
                <h4 id="kosten-nu" className="font-semibold">Totale maandkosten nu</h4>
                <dl className="mt-2 space-y-1">
                  <CostLine label="Commissie aan je bestelplatform" amount={+commission} />
                  {+website > 0 && <CostLine label="Bestaande websitekosten" amount={+website} />}
                </dl>
                <p className="mt-3 border-t border-line pt-2 text-lg font-semibold">{format.format(current)} p/m in totaal</p>
              </section>
              <section aria-labelledby="kosten-straks" className="rounded-xl bg-canvas p-4 text-sm">
                <h4 id="kosten-straks" className="font-semibold">Totale maandkosten met directe orders</h4>
                <dl className="mt-2 space-y-1">
                  <CostLine label="Aan je bestelplatform voor orders via dat platform" amount={remaining} />
                  <CostLine label="Abonnement aan Lorvex" amount={selected.monthly} />
                  <CostLine label="Transactiekosten aan Mollie" amount={mollieFees} />
                  {extraCosts > 0 && <CostLine label="Extra kosten voor directe orders" amount={extraCosts} />}
                  {continuingWebsite > 0 && <CostLine label="Websitekosten die je blijft betalen" amount={continuingWebsite} />}
                </dl>
                <p className="mt-3 border-t border-line pt-2 text-lg font-semibold">{format.format(future)} p/m in totaal</p>
              </section>
            </div>
            <p className="mt-4 text-lg font-semibold">{difference > 0
              ? `Je bespaart naar schatting ${format.format(difference)} per maand.`
              : difference < 0
                ? `Je maandkosten stijgen naar schatting met ${format.format(-difference)}.`
                : 'Je maandkosten blijven gelijk.'}</p>
            <p className="mt-1 text-sm text-muted">De eenmalige inrichting staat buiten deze maandvergelijking. {difference > 0 && 'Je houdt de besparing zelf.'}</p>
            {difference > 0 && <p className="mt-1 text-sm text-muted">Bij deze besparing verdien je de inrichting terug in circa {Math.ceil(selected.setup / difference)} abonnementsmaanden.</p>}
          </> : <p className="text-sm">Vul geldige bedragen en een heel aantal bestellingen in.</p>}
        </div>
      </details>
    </div>
  );
}

function CostLine({ label, amount }: { label: string; amount: number }) {
  return <div className="flex items-start justify-between gap-2">
    <dt>{label}</dt>
    <dd className="whitespace-nowrap tabular-nums">{format.format(amount)}</dd>
  </div>;
}

const inputClass = 'mt-2 block w-full rounded-xl border border-line bg-canvas p-3 text-base';

function Amount({ label, value, change, whole }: { label: string; value: string; change: (value: string) => void; whole?: boolean }) {
  return <label className="text-sm font-medium">{label}
    <input className={inputClass} type="number" step={whole ? '1' : '0.01'} min="0" max="10000000" value={value} onChange={event => change(event.target.value)} />
  </label>;
}
