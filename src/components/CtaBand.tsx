import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { waLink, WA_VOORBEELD, WA_LABEL } from '@/lib/site';
import { Reveal } from './Reveal';

// Vaste afsluiter op elke pagina: het hoofddoel van de site is een aanvraag voor een gratis voorbeeldontwerp.
export default function CtaBand({
  title = 'Eerst zien, dan beslissen.',
  text = 'Vraag een gratis voorbeeldontwerp aan. Je ziet hoe je nieuwe website eruit kan zien voordat je iets betaalt. Website vanaf €350, met direct contact met de bouwer.'
}: { title?: string; text?: string }) {
  return (
    <section className="wrap pb-[clamp(80px,10vw,150px)]">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-night p-[clamp(32px,6vw,88px)] text-white shadow-glow">
          <div aria-hidden className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-white/[.09] blur-[100px]" />
          <div className="relative flex flex-wrap items-end justify-between gap-10">
            <div className="max-w-[720px]">
              <h2 className="h2 text-white">{title}</h2>
              <p className="lead mt-6 text-white/65">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact#voorbeeldontwerp" className="btn-light">Vraag gratis voorbeeldontwerp aan <ArrowRight size={16} /></Link>
              <a href={waLink(WA_VOORBEELD)} className="btn border border-white/15 bg-white/5 text-white hover:bg-white/10"><MessageCircle size={18} /> {WA_LABEL}</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
