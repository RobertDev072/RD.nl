'use client';
import { ArrowRight, Loader2, MessageCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formTopics } from '@/lib/content';
import { site, waLink, WA_LABEL } from '@/lib/site';
import { CONTACT_NOTICE_TEXT, MARKETING_CONSENT_TEXT } from '@/lib/consent';

type Topic = (typeof formTopics)[number];

// Pakket uit /prijzen?pakket=... vertaald naar een onderwerp in het formulier.
const fromPlan: Record<string, Topic> = { start: 'Website', groei: 'Website', webshop: 'Webshop', 'pro-webshop': 'Online bestellen', crm: 'CRM of ERP', erp: 'CRM of ERP' };

export default function ContactForm() {
  const [plan, setPlan] = useState('');
  const [error, setError] = useState('');
  const [fallback, setFallback] = useState('');
  const [picked, setPicked] = useState<Topic[]>([]);
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');

  // Onderwerp voorselecteren als iemand vanaf een dienst- of prijzenpagina komt. We lezen de URL pas
  // in de browser, zodat het formulier gewoon in de server-HTML staat (geen Suspense nodig).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('pakket') || '';
    const t = (q.get('onderwerp') || '') as Topic;
    const initial = formTopics.includes(t) ? t : fromPlan[p];
    setPlan(p);
    if (initial) setPicked([initial]);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    const phone = String(f.get('phone') || '').trim();
    const company = String(f.get('company') || '').trim();
    const typed = String(f.get('message') || '').trim();
    if (!name || !email || (!typed && picked.length === 0)) {
      setError('Vul je naam en e-mailadres in, en kies wat je wilt laten maken of schrijf het kort op.');
      return;
    }
    // Zonder eigen tekst sturen we een nette standaardaanvraag mee.
    const message = typed || `Graag een gratis voorbeeldontwerp voor: ${picked.join(', ')}.`;
    const full = `${plan ? `[Pakket: ${plan}] ` : ''}${message}`;
    // Als versturen mislukt, kan de bezoeker dezelfde aanvraag direct via WhatsApp sturen.
    const wa = waLink(`Hoi Robert, ik wil graag een gratis voorbeeldontwerp.\n\nNaam: ${name}${company ? `\nBedrijf: ${company}` : ''}\nE-mail: ${email}${phone ? `\nTelefoon: ${phone}` : ''}${picked.length ? `\nOnderwerp: ${picked.join(', ')}` : ''}\n\n${message}`);
    setError(''); setFallback(''); setState('busy');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name, email, phone, company, message: full, website: f.get('site'),
          services: picked, marketing: f.get('marketing') === 'on', company_website: f.get('company_website')
        })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setState('done'); return; }
      setState('idle');
      if (r.status === 400) { setError(j.error || 'Controleer je gegevens en probeer het opnieuw.'); return; }
      setError(j.error || 'Versturen lukte niet.');
      setFallback(wa);
    } catch {
      setState('idle');
      setError('Versturen lukte niet.');
      setFallback(wa);
    }
  };

  const toggle = (t: Topic) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  if (state === 'done') {
    return (
      <div role="status" className="card grid gap-5 p-[clamp(24px,3.5vw,44px)]">
        <p className="h3 text-[28px]">Bedankt, je aanvraag is binnen.</p>
        <ol className="grid gap-3 text-[16px] leading-relaxed text-muted">
          <li><b className="text-ink">1. Ik bekijk je aanvraag</b> en neem meestal binnen één werkdag contact op, per e-mail of telefoon.</li>
          <li><b className="text-ink">2. Je krijgt een gratis voorbeeldontwerp</b>, zodat je ziet wat je kunt verwachten.</li>
          <li><b className="text-ink">3. Pas daarna beslis je.</b> Geen verplichtingen.</li>
        </ol>
        <a href={site.whatsapp} className="inline-flex items-center gap-2 text-[15px] font-medium underline decoration-ink/30 underline-offset-4"><MessageCircle size={16} /> Liever sneller? {WA_LABEL}</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card grid gap-5 p-[clamp(24px,3.5vw,44px)]" noValidate>
      <div>
        <h2 className="h3 text-[28px]">Vraag je gratis voorbeeldontwerp aan</h2>
        <p className="mt-2 text-[15px] text-muted">Vier velden, één minuut. Ik reageer meestal binnen één werkdag. Liever direct? <a href={site.whatsapp} className="underline">{WA_LABEL}</a>.</p>
      </div>
      <fieldset>
        <legend className="mb-3 text-[14px] font-medium">Wat wil je laten maken?</legend>
        <div className="flex flex-wrap gap-2">
          {formTopics.map((t) => (
            <button key={t} type="button" onClick={() => toggle(t)} aria-pressed={picked.includes(t)} className={'rounded-full border px-4 py-2 text-[14px] transition-all ' + (picked.includes(t) ? 'border-accent bg-accent text-white' : 'border-line bg-white hover:border-ink/40')}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Naam" placeholder="Je naam" autoComplete="name" required />
        <Field id="company" label="Bedrijf (optioneel)" placeholder="Bedrijfsnaam" autoComplete="organization" />
        <Field id="email" label="E-mailadres" placeholder="naam@bedrijf.nl" type="email" autoComplete="email" required />
        <Field id="phone" label="Telefoon (optioneel)" placeholder="06 12345678" type="tel" autoComplete="tel" />
      </div>
      <details className="group">
        <summary className="cursor-pointer text-[14px] font-medium text-muted hover:text-ink">Iets toelichten of je huidige website doorgeven (optioneel)</summary>
        <div className="mt-4 grid gap-5">
          <Field id="site" label="Huidige website (optioneel)" placeholder="www.jouwzaak.nl" />
          <label htmlFor="message" className="grid gap-2 text-[14px] font-medium">
            Toelichting (optioneel)
            <textarea id="message" name="message" rows={4} placeholder="Bijvoorbeeld: ik wil een nieuwe website met online afspraken." className="rounded-2xl border border-line bg-canvas px-4 py-3.5 text-[16px] font-normal outline-none transition focus:border-accent focus:bg-white" />
          </label>
        </div>
      </details>
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-px w-px opacity-0" />
      <p className="text-[13px] text-muted">{CONTACT_NOTICE_TEXT} Lees de <a href="/privacy" className="underline">privacyverklaring</a>.</p>
      <label className="flex items-start gap-3 text-[14px]">
        <input type="checkbox" name="marketing" className="mt-1 h-4 w-4" />
        <span>{MARKETING_CONSENT_TEXT} <span className="text-muted">(optioneel)</span></span>
      </label>
      {error && (
        <div role="alert" className="grid gap-3 rounded-2xl bg-canvas p-4 text-[14px]">
          <p className="text-[#c2410c]">{error}</p>
          {fallback && <a href={fallback} className="btn-accent w-full sm:w-auto"><MessageCircle size={17} /> Stuur je aanvraag via WhatsApp</a>}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'busy'} className="btn-accent w-full disabled:opacity-60 sm:w-auto">
          {state === 'busy' ? <>Versturen <Loader2 size={17} className="animate-spin" /></> : <>Vraag gratis voorbeeldontwerp aan <ArrowRight size={17} /></>}
        </button>
        <a href={site.whatsapp} className="inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink"><MessageCircle size={16} /> Of via {WA_LABEL}</a>
      </div>
    </form>
  );
}

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label htmlFor={id} className="grid gap-2 text-[14px] font-medium">
      {label}
      <input id={id} name={id} className="h-[52px] rounded-2xl border border-line bg-canvas px-4 text-[16px] font-normal outline-none transition focus:border-accent focus:bg-white" {...rest} />
    </label>
  );
}
