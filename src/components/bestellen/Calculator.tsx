'use client';
import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { bestelPakketten } from '@/lib/pricing';

const fields = [
  ['Platformomzet per maand (€)', 500, 10000000],
  ['Deel dat direct gaat bestellen (%)', 50, 100],
  ['Gemiddelde bestelling (€)', 25, 10000],
  ['Commissie volgens je contract (%)', 14, 100],
  ['Kosten per betaling (€)', 0.32, 500],
  ['Extra kosten per bestelling (€)', 0, 10000]
] as const;
const format = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
const defaults = fields.map(([,value]) => String(value));

export default function Calculator() {
  const [values, setValues] = useState(defaults);
  const [plan, setPlan] = useState(0);
  const [revenue, share, average, commission, payment, extra] = values.map(Number);
  const valid = average > 0 && values.every((v,i) => v !== '' && +v >= 0 && +v <= fields[i][2]);
  const selected = bestelPakketten[plan];
  const directRevenue = revenue * share / 100;
  const avoided = directRevenue * commission / 100;
  const costs = selected.monthly + (average > 0 ? directRevenue / average : 0) * (payment + extra);
  const delta = Math.round((avoided - costs) * 100) / 100;

  return (
    <div className="rounded-[28px] bg-white p-6 text-ink sm:p-9">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">Jouw berekening</h3>
        <button className="flex items-center gap-1 py-2 text-sm underline" onClick={() => { setValues(defaults); setPlan(0); }}><RotateCcw size={14}/>Herstel</button>
      </div>
      <label className="mt-4 block text-sm font-medium">Pakket
        <select className="mt-2 block w-full rounded-xl border border-line bg-canvas p-3" value={plan} onChange={e => setPlan(Number(e.target.value))}>
          {bestelPakketten.map((p, index) => <option key={p.name} value={index}>{p.name} · €{p.monthly} per maand</option>)}
        </select>
      </label>
      <div className="my-6 grid items-end gap-4 sm:grid-cols-2">
        {fields.map(([name,,max],i) =>
          <label key={name} className="text-sm font-medium">{name}
            <input className="mt-2 block w-full rounded-xl border border-line bg-canvas p-3 text-base invalid:border-red-600" type="number" step="any" min={i === 2 ? 0.01 : 0} max={max} required value={values[i]} onChange={e => setValues(values.map((v,j) => i===j ? e.target.value : v))} />
          </label>
        )}
      </div>
      <div aria-live="polite" aria-atomic>
        {valid ? <>
          <p className="flex justify-between gap-3 text-sm">Vermeden commissie <span>{format.format(avoided)}</span></p>
          <p className="mt-2 flex justify-between gap-3 text-sm">Directe kosten incl. abonnement <span>{format.format(costs)}</span></p>
          <p className="mt-5 border-t border-line pt-4 text-lg tracking-tight"><b className="text-3xl">{format.format(Math.abs(delta))}</b> {delta < 0 ? 'duurder' : 'voordeel'} per maand</p>
          <p className="mt-2 text-sm text-muted">{delta > 0 ? `De inrichting is na ongeveer ${Math.ceil(selected.setup / delta)} betaalde maanden terugverdiend bij deze aantallen.` : 'Bij deze aantallen levert de berekening geen terugverdientijd op.'}</p>
        </> : <p>Vul geldige bedragen in. De gemiddelde bestelling moet groter zijn dan €0.</p>}
      </div>
    </div>
  );
}
