'use client';
import { useState, type FormEvent } from 'react';
import { Minus, Plus } from 'lucide-react';

export type Dish = { id: number; name: string; category: string; price: number; stock: number };
export const initialDishes: Dish[] = [
  { id: 1, name: 'Roti Vega', category: 'Hoofdgerechten', price: 16.5, stock: 8 },
  { id: 2, name: 'Bara', category: 'Bijgerechten', price: 4.5, stock: 0 }
];

const price = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });

export default function Catalog({ dishes, setDishes }: { dishes: Dish[]; setDishes: (dishes: Dish[]) => void }) {
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  function addDish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('dish')).trim();
    const category = String(data.get('category')).trim();
    const amount = Number(data.get('price'));
    const stock = Number(data.get('stock'));

    if (!name || !category || !Number.isFinite(amount) || amount <= 0 ||
        !Number.isInteger(stock) || stock < 0) {
      setMessage('Vul een gerecht, categorie, prijs en geldig aantal porties in.');
      return;
    }
    const match = dishes.find(dish => dish.category.toLowerCase() === category.toLowerCase());
    setDishes([...dishes, { id: dishes.length + 1, name, category: match?.category ?? category, price: amount, stock }]);
    setMessage(`${name} toegevoegd aan ${match?.category ?? category}.`);
    setAdding(false);
  }

  const categories = [...new Set(dishes.map(dish => dish.category))];

  return <>
    <h3>Gerechten en voorraad</h3>
    <p className="mb-3 mt-2 text-sm text-muted">Pas de porties aan of voeg een gerecht toe. Met nul porties staat een gerecht op uitverkocht.</p>
    {categories.map(category => <div key={category} className="mt-4">
      <h4 className="text-sm font-semibold text-muted">{category}</h4>
      <ul className="divide-y divide-line border-b border-line">
        {dishes.filter(dish => dish.category === category).map(dish => <li key={dish.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
          <div className="min-w-0 break-words"><b>{dish.name}</b><p className="text-sm text-muted">{price.format(dish.price)}</p></div>
          <div className="flex items-center gap-2 text-sm">
            <button type="button" className="grid size-9 place-items-center rounded-full border disabled:opacity-40" aria-label={`Minder porties ${dish.name}`} disabled={dish.stock === 0} onClick={() => setDishes(dishes.map(d => d.id === dish.id ? { ...d, stock: d.stock - 1 } : d))}><Minus size={16}/></button>
            <span aria-live="polite">{dish.stock === 0 ? 'Uitverkocht' : `${dish.stock} over`}</span>
            <button type="button" className="grid size-9 place-items-center rounded-full border disabled:opacity-40" aria-label={`Meer porties ${dish.name}`} disabled={dish.stock >= 999} onClick={() => setDishes(dishes.map(d => d.id === dish.id ? { ...d, stock: d.stock + 1 } : d))}><Plus size={16}/></button>
          </div>
        </li>)}
      </ul>
    </div>)}
    <p className="mb-3 mt-3 text-sm text-muted" role="status">{message}</p>
    {adding ? <form onSubmit={addDish} className="grid gap-3">
      <label className="grid gap-1 text-sm">Gerecht<input name="dish" required maxLength={70} className="rounded-lg border border-line p-2"/></label>
      <label className="grid gap-1 text-sm">Categorie<input name="category" required maxLength={45} list="demo-categories" className="rounded-lg border border-line p-2"/></label>
      <datalist id="demo-categories">{categories.map(category => <option key={category} value={category}/>)}</datalist>
      <div className="grid grid-cols-2 gap-3">
        <label className="grid min-w-0 gap-1 text-sm">Prijs (€)<input name="price" type="number" step="0.01" min="0.01" max="999" required className="w-full rounded-lg border border-line p-2"/></label>
        <label className="grid min-w-0 gap-1 text-sm">Porties<input name="stock" type="number" step="1" min="0" max="999" required defaultValue="5" className="w-full rounded-lg border border-line p-2"/></label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="btn-primary" type="submit">Gerecht opslaan</button>
        <button className="btn-ghost" type="button" onClick={() => setAdding(false)}>Annuleren</button>
      </div>
    </form> : <button className="btn-primary mt-2 self-start" onClick={() => setAdding(true)}><Plus size={17}/> Gerecht toevoegen</button>}
  </>;
}
