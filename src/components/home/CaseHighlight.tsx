import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

// Highlight of the Hewitt & Hewitt ordering platform, directly under the hero.
// Figures are the restaurant's own dashboard numbers (first 3 days live, Dec 2026), shared with permission.
export default function CaseHighlight() {
  return (
    <section className="relative bg-night py-[clamp(64px,9vw,120px)] text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <Reveal>
          <p className="chip border-white/20 bg-white/10 text-white"><span className="h-2 w-2 rounded-full bg-white" /> Nieuw · Eigen bestelplatform voor restaurants</p>
          <h2 className="mt-6 text-[clamp(32px,4.6vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Hewitt &amp; Hewitt: € 834 omzet in de eerste 3 dagen. Zonder commissie.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[18px] text-white/75">
            Een eigen bestelplatform onder hun eigen naam: klanten bestellen online, betalen met iDEAL en kiezen bezorgen of afhalen.
            Elke euro blijft bij het restaurant, in plaats van een deel aan een bestelplatform.
          </p>
          <ul className="mt-7 grid gap-2.5 text-[15.5px] text-white/85">
            {['Bestellen en betalen via iDEAL (Mollie)', 'Melding en bon direct in de keuken', 'Bestellingen, menu en omzet zelf beheren'].map((t) => (
              <li key={t} className="flex items-center gap-2.5"><span className="grid h-5 w-5 place-items-center rounded-full bg-white text-night"><Check size={12} strokeWidth={3} /></span>{t}</li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projecten/hewitt-hewitt" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-night">Bekijk het project <ArrowRight size={17} /></Link>
            <Link href="/diensten/online-bestellen-zonder-commissie" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[15px]">Bestelsysteem zonder commissie</Link>
          </div>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-2 gap-3">
            {([['€ 834', 'omzet incl. btw'], ['17', 'bestellingen'], ['€ 49', 'gemiddelde bestelling'], ['0%', 'commissie per bestelling']] as const).map(([n, l]) => (
              <div key={l} className="rounded-3xl bg-white/[.07] p-6 ring-1 ring-white/10">
                <p className="text-[clamp(30px,3.4vw,46px)] font-semibold tracking-tight">{n}</p>
                <p className="mt-1 text-[14px] text-white/65">{l}</p>
              </div>
            ))}
            <p className="col-span-2 mt-1 text-[12.5px] text-white/60">Cijfers uit het eigen dashboard van Hewitt &amp; Hewitt, eerste 3 dagen live (december 2026).</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
