export const requestUrl = '/contact?pakket=pro-webshop#voorbeeldontwerp';

export const menu = [
  { id: 'margherita', name: 'Margherita', description: 'Tomaat, mozzarella, basilicum', cents: 1250 },
  { id: 'diavola', name: 'Diavola', description: 'Pittige salami, mozzarella', cents: 1500 },
  { id: 'tiramisu', name: 'Tiramisu', description: 'Mascarpone, espresso, cacao', cents: 650 }
];

const currency = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
export const amount = (cents: number) => currency.format(cents / 100);
