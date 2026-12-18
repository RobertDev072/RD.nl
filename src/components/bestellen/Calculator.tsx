'use client';
import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { bestellen } from '@/lib/pricing';

const fields = [
  ['Bestellingen per maand', 100, 100000],
  ['Gemiddeld bedrag (€)', 25, 10000],
  ['Commissie nu (%)', 13, 100],
  ['Kosten per betaling (€)', 0.32, 500],
  ['Extra kosten per bestelling (€)', 0, 10000],
  ['Hosting, mail en domein per maand (€)', 25, 10000]
] as const;
const format = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
const defaults = fields.map(([,value]) => String(value));

export default function Calculator() {
  const [values,setValues] = useState(defaults);
  const [count, average, commission, payment, extra, hosting] = values.map(Number);
  const valid = values.every((v,i) => v !== '' && +v>=0 && +v<=fields[i][2] && (i!==0 || Number.isInteger(+v)));
  const fees = count*average*commission/100;
  const costs = bestellen.monthly + hosting + count*(payment+extra);
  const delta = Math.round((fees-costs)*100)/100;

  return (
    <div className="rounded-[28px] bg-white p-6 text-ink sm:p-9">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">Jouw berekening</h3>
        <button className="flex items-center gap-1 py-2 text-sm underline" onClick={() => setValues(defaults)}><RotateCcw size={14}/>Herstel</button>
      </div>
      <div className="my-6 grid items-end gap-4 sm:grid-cols-2">
        {fields.map(([name,,max],i) =>
          <label key={name} className="text-sm font-medium">{name}
            <input className="mt-2 block w-full rounded-xl border border-line bg-canvas p-3 text-base invalid:border-red-600" type="number" step={i===0?1:'any'} min="0" max={max} required value={values[i]} onChange={e => setValues(values.map((v,j) => i===j ? e.target.value : v))} />
          </label>
        )}
      </div>
      <div aria-live="polite" aria-atomic>
        {valid ? <>
          <p className="flex justify-between gap-3 text-sm">Commissie nu <span>{format.format(fees)}</span></p>
          <p className="mt-2 flex justify-between gap-3 text-sm">Direct bestellen inclusief maandbedrag <span>{format.format(costs)}</span></p>
          <p className="mt-5 border-t border-line pt-4 text-lg tracking-tight"><b className="text-3xl">{format.format(Math.abs(delta))}</b> {delta < 0 ? 'duurder' : 'voordeel'} per maand</p>
          <p className="mt-2 text-sm text-muted">{delta > 0 ? 'Je verdient de inrichting terug in ongeveer '+Math.ceil(bestellen.setup/delta)+' maanden.' : 'Met deze aantallen verdien je de inrichting niet terug.'}</p>
        </> : <p>Vul alle velden in met geldige bedragen, een heel aantal bestellingen en een percentage tussen 0 en 100.</p>}
      </div>
    </div>
  );
}
