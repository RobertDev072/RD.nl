'use client';
import { useState } from 'react';
import { bestelInbegrepen, bestelInrichting, bestelPakketten, euro } from '@/lib/pricing';

const format = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

const mollieFee = 0.32;
const maxAmount = 10000000;
const toCents = (amount: number) => Math.round(amount * 100);

export default function Calculator() {
  const [turnover, setTurnover] = useState('1000');
  const [commissionRate, setCommissionRate] = useState('14');
  const [orders, setOrders] = useState('50');
  const [website, setWebsite] = useState('0');
  const [plan, setPlan] = useState(0);
  const selected = bestelPakketten[plan];

  const valid = [turnover, orders, website, commissionRate].every(value =>
    value !== '' && Number.isFinite(+value) && +value >= 0 && +value <= maxAmount
  ) && +commissionRate <= 100 && Number.isInteger(+orders);
  const commission = toCents(+turnover * +commissionRate / 100);
  const websiteCost = toCents(+website);
  const mollieFees = +orders * toCents(mollieFee);
  const subscription = toCents(selected.monthly);
  const current = commission + websiteCost;
  const future = subscription + mollieFees;
  const difference = current - future;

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
        <p className="mt-3 text-sm text-muted">Gebruik Thuisbezorgd om nieuwe gasten te bereiken en geef vaste gasten je eigen bestellink. Schat hieronder hoeveel omzet en bestellingen per maand van Thuisbezorgd naar jouw bestelpagina kunnen overstappen.</p>
        <div className="my-5 grid gap-4 sm:grid-cols-2">
          <Amount label="Omzet die overstapt per maand (€)" value={turnover} change={setTurnover} />
          <Amount label="Commissie Thuisbezorgd (%)" value={commissionRate} change={setCommissionRate} max={100} />
          <Amount label="Bestellingen die rechtstreeks online betaald worden per maand" value={orders} change={setOrders} whole />
          <Amount label="Websitekosten die wegvallen per maand (€)" value={website} change={setWebsite} />
        </div>
        <p className="mb-5 text-xs text-muted">Vul de commissie uit je Thuisbezorgd-contract in. De 14% is een voorbeeld. Vul alleen websitekosten in voor een pakket dat je opzegt.</p>
        <div aria-live="polite">
          {valid ? <>
            <div className="grid gap-3 sm:grid-cols-2">
              <section aria-labelledby="kosten-nu" className="rounded-xl bg-canvas p-4 text-sm">
                <h4 id="kosten-nu" className="font-semibold">Voor deze orders via Thuisbezorgd</h4>
                <dl className="mt-2 space-y-1">
                  <CostLine label={`Commissie Thuisbezorgd (${Number(commissionRate).toLocaleString('nl-NL')}%)`} cents={commission} />
                  <CostLine label="Websitepakket dat je opzegt" cents={websiteCost} />
                </dl>
                <p className="mt-3 border-t border-line pt-2 text-lg font-semibold">{format.format(current / 100)} p/m in totaal</p>
              </section>
              <section aria-labelledby="kosten-straks" className="rounded-xl bg-canvas p-4 text-sm">
                <h4 id="kosten-straks" className="font-semibold">Voor deze orders via Lorvex</h4>
                <dl className="mt-2 space-y-1">
                  <CostLine label={`Lorvex ${selected.name}`} cents={subscription} />
                  <CostLine label={`Mollie (${format.format(mollieFee)} per betaling)`} cents={mollieFees} />
                </dl>
                <p className="mt-3 border-t border-line pt-2 text-lg font-semibold">{format.format(future / 100)} p/m in totaal</p>
              </section>
            </div>
            <p className="mt-4 text-lg font-semibold">{difference > 0
              ? `Je bespaart naar schatting ${format.format(difference / 100)} per maand.`
              : difference < 0
                ? `Je maandkosten stijgen naar schatting met ${format.format(-difference / 100)}.`
                : 'Je maandkosten blijven gelijk.'}</p>
            <p className="mt-1 text-sm text-muted">De eenmalige inrichting staat buiten deze maandvergelijking. We rekenen met € 0,32 per Mollie-betaling. Controleer je eigen tarief. {difference > 0 && 'Je houdt de besparing zelf.'}</p>
            <p className="mt-1 text-sm text-muted">Voor bestellingen die via Thuisbezorgd blijven binnenkomen, betaal je de commissie gewoon aan Thuisbezorgd.</p>
            {difference > 0 && <p className="mt-1 text-sm text-muted">Bij deze besparing verdien je de inrichting terug in circa {Math.ceil(toCents(selected.setup) / difference)} abonnementsmaanden.</p>}
          </> : <p className="text-sm">Vul geldige bedragen en een heel aantal bestellingen in.</p>}
        </div>
      </details>
    </div>
  );
}

function CostLine({ label, cents }: { label: string; cents: number }) {
  return <div className="flex items-start justify-between gap-2">
    <dt>{label}</dt>
    <dd className="whitespace-nowrap tabular-nums">{format.format(cents / 100)}</dd>
  </div>;
}

const inputClass = 'mt-2 block w-full rounded-xl border border-line bg-canvas p-3 text-base';

function Amount({ label, value, change, whole, max = maxAmount }: { label: string; value: string; change: (value: string) => void; whole?: boolean; max?: number }) {
  return <label className="text-sm font-medium">{label}
    <input className={inputClass} type="number" step={whole ? '1' : '0.01'} min="0" max={max} value={value} onChange={event => change(event.target.value)} />
  </label>;
}
