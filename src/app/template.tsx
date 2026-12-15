// Pagina-overgang. Een template wordt bij elke navigatie opnieuw gemount, dus de CSS-animatie
// speelt opnieuw af. Bewust zonder JavaScript: de inhoud is direct bij de eerste paint zichtbaar.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
