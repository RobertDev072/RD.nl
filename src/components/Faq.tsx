'use client';
import { Plus } from 'lucide-react';
import { useId, useState } from 'react';

// Alle antwoorden staan altijd in de HTML, ook als ze dicht zijn. Zo kunnen Google en
// AI-crawlers (die vaak geen JavaScript uitvoeren) elk antwoord lezen, en klopt de FAQPage-
// structured data met wat er op de pagina staat. Openklappen gebeurt met CSS (.faq-panel).
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        const panel = `${uid}-a${i}`;
        return (
          <li key={it.q}>
            <h3 className="m-0">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={panel} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="text-[clamp(18px,1.6vw,22px)] font-semibold tracking-tight">{it.q}</span>
                <span aria-hidden className={'grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ' + (isOpen ? 'rotate-45 border-ink bg-ink text-white' : 'border-line')}><Plus size={18} /></span>
              </button>
            </h3>
            <div id={panel} role="region" className="faq-panel" data-open={isOpen} aria-hidden={!isOpen}>
              <div>
                <p className="max-w-[70ch] pb-7 text-[16px] leading-relaxed text-muted">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
