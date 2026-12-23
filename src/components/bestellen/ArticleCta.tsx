import Link from 'next/link';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Reveal } from '../Reveal';
import { bestelPakketten, euro } from '@/lib/pricing';
import { CALL_LABEL, site, waLink } from '@/lib/site';

const [basic, pro] = bestelPakketten;

/** Kaart naast een horeca-artikel: prijs en demonstratie van Lorvex Bestellen. */
export function BestellenCard() {
  return (
    <Link href="/#systeem" className="card group block bg-night p-6 text-white">
      <p className="text-[18px] font-semibold leading-snug">Lorvex Bestellen</p>
      <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">Je eigen bestelpagina. {basic.name} {euro(basic.monthly)} of {pro.name} {euro(pro.monthly)} per maand incl. btw. Geen inrichtingskosten.</p>
      <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold">Probeer de demo <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
    </Link>
  );
}

/** Afsluiter onder horeca-artikelen. De titel gaat mee in het WhatsApp-bericht, zo weet Robert zonder tracking waar iemand vandaan komt. */
export function BestellenCta({ article }: { article: string }) {
  return (
    <section className="wrap pb-[clamp(80px,10vw,150px)]" aria-labelledby="bestellen-cta">
      <Reveal>
        <div className="rounded-[36px] bg-night p-[clamp(32px,6vw,88px)] text-white shadow-glow">
          <h2 id="bestellen-cta" className="h2 max-w-[18ch] text-white">Bekijk het met je eigen menukaart.</h2>
          <p className="lead mt-6 max-w-[60ch] text-white/70">Vraag een demonstratie aan of probeer Lorvex Bestellen 30 dagen, als er een proefplek vrij is. Stop je daarna, dan betaal je Lorvex niets. Eventuele transactiekosten van Mollie blijven voor jou.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={waLink(`Hoi Robert, ik las "${article}" en wil graag een demonstratie van Lorvex Bestellen.`)} className="btn-light"><MessageCircle size={18} /> Vraag een demonstratie aan</a>
            <a href={site.phoneHref} className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10"><Phone size={16} /> {CALL_LABEL}</a>
            <Link href="/#voordeel" className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10">Vergelijk je kosten <ArrowRight size={16} /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
