'use client';
import Link from 'next/link';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, CalendarCheck, Check, MessageCircle } from 'lucide-react';
import { useRef, type PointerEvent } from 'react';
import { BrowserFrame, ScreenCard } from '../Frames';
import { site, waLink, WA_VOORBEELD, WA_LABEL } from '@/lib/site';


export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const visY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const visRot = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  const layer = (depth: number) => ({ x: useTransform(sx, (v) => v * depth), y: useTransform(sy, (v) => v * depth) });
  const l1 = layer(18), l2 = layer(36), l3 = layer(60);
  const tiltX = useTransform(sy, [-1, 1], [6, -6]);
  const tiltY = useTransform(sx, [-1, 1], [-8, 8]);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const words = ['Ik', 'bouw', 'je', 'website,', 'app', 'of', 'platform.'];

  return (
    <section ref={ref} onPointerMove={onMove} className="relative min-h-[100svh] overflow-hidden pt-[76px]">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="anim-breathe absolute -top-[20%] right-[-10%] h-[90vh] w-[90vh] rounded-full bg-haze/60 blur-[140px]" />
      <div aria-hidden className="absolute bottom-[-30%] left-[-10%] h-[70vh] w-[70vh] rounded-full bg-haze/40 blur-[140px]" />

      <div className="wrap relative grid min-h-[calc(100svh-76px)] items-center gap-12 py-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-6">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          <div className="chip anim-fade-up">
            <span className="h-2 w-2 animate-pulseRing rounded-full bg-accent" /> Lorvex · Webbureau in {site.city}
          </div>

          <h1 className="display mt-7 text-[clamp(46px,6.3vw,116px)]" aria-label="Ik bouw je website, app of platform. En zorg dat je geen klant mist.">
            <span aria-hidden className="block">
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[.08em] align-bottom">
                  <span className="anim-rise inline-block" style={{ animationDelay: `${0.05 + i * 0.05}s` }}>{w}</span>
                  {' '}
                </span>
              ))}
            </span>
            <span aria-hidden className="anim-fade-up mt-3 block text-[0.56em] leading-[1] text-soft" style={{ animationDelay: '0.35s' }}>
              En zorg dat je <span className="script text-[1.3em]">geen klant</span> mist.
            </span>
          </h1>

          <p className="lead anim-fade-up mt-7 max-w-[52ch]" style={{ animationDelay: '0.2s' }}>
            <b className="font-semibold text-ink">Lorvex is een webbureau in {site.city}</b> dat websites vanaf €350 bouwt, met een gratis voorbeeldontwerp vooraf. Ook webshops zonder commissie, CRM, ERP en AI-automatisering die aanvragen via WhatsApp opvolgt en afspraken in je agenda zet.
          </p>

          <div className="anim-fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.3s' }}>
            <Link href="/contact#voorbeeldontwerp" className="btn-accent">Vraag gratis voorbeeldontwerp aan <ArrowRight size={17} /></Link>
            <a href={waLink(WA_VOORBEELD)} className="btn-ghost"><MessageCircle size={17} /> {WA_LABEL}</a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-muted">
            {['Gratis voorbeeldontwerp', 'Website vanaf €350', 'Hosting en onderhoud geregeld', 'Direct contact met de bouwer'].map((t, i) => (
              <li key={t} className="anim-fade-up flex items-center gap-2" style={{ animationDelay: `${0.4 + i * 0.06}s` }}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-50 text-accent"><Check size={12} strokeWidth={3} /></span>{t}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* visual */}
        <motion.div style={{ y: visY, rotate: visRot }} className="relative h-[clamp(420px,52vw,760px)] lg:-mr-[6vw]">
          <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1600 }} className="absolute inset-0">
            <div className="anim-card-a absolute right-[2%] top-[4%] w-[72%]" style={{ animationDelay: '0.15s' }}>
              <motion.div style={l1}>
                <BrowserFrame src="/img/vp-desktop.webp" alt="VeriPasso, SaaS voor digitale productpaspoorten, gebouwd door Lorvex" url="veripasso.com" className="opacity-90" />
              </motion.div>
            </div>
            <div className="anim-card-b absolute left-[2%] top-[22%] w-[80%]" style={{ animationDelay: '0.25s' }}>
              <motion.div style={l2}>
                <BrowserFrame src="/img/sg-desktop.webp" alt="Website van SG Onderneming, bouw en verduurzaming, gebouwd door Lorvex" url="sgonderneming.nl" priority />
              </motion.div>
            </div>
            <div className="anim-card-c absolute bottom-[2%] right-[8%] w-[22%] min-w-[110px]" style={{ animationDelay: '0.35s' }}>
              <motion.div style={l3}>
                <ScreenCard src="/img/gt-mobile.webp" alt="Goaltje, web app voor WK-voetbalpoules, op mobiel" priority />
              </motion.div>
            </div>

            <motion.div style={l3} initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.4, type: 'spring', stiffness: 160, damping: 16 }} className="absolute left-[-2%] top-[8%] origin-top-left scale-[.82] sm:scale-100">
              <Float><div className="card flex items-center gap-3 rounded-2xl px-4 py-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#16a34a] text-white"><MessageCircle size={17} /></span><span className="leading-tight"><b className="block text-[13px]">Nieuwe aanvraag</b><span className="text-[12px] text-muted">via WhatsApp · nu</span></span></div></Float>
            </motion.div>
            <motion.div style={l2} initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.6, type: 'spring', stiffness: 160, damping: 16 }} className="absolute bottom-[12%] left-[2%] origin-bottom-left scale-[.82] sm:left-[6%] sm:scale-100">
              <Float delay={1.2}><div className="card flex items-center gap-3 rounded-2xl px-4 py-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white"><CalendarCheck size={17} /></span><span className="leading-tight"><b className="block text-[13px]">Afspraak ingepland</b><span className="text-[12px] text-muted">morgen · 11:00</span></span></div></Float>
            </motion.div>
            <motion.div style={l1} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, type: 'spring', stiffness: 160, damping: 16 }} className="absolute right-[0%] top-[-2%] hidden md:block">
              <Float delay={0.6}><div className="card flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px]"><b>Eerst zien,</b> dan beslissen</div></Float>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 hidden flex-col items-center gap-2 text-soft xl:flex" style={{ right: 'var(--pad)' }}>
        <span className="eyebrow text-[10px]">Scroll</span>
        <span className="relative h-10 w-[2px] overflow-hidden rounded bg-line"><span className="anim-scrollcue absolute inset-x-0 top-0 h-4 rounded bg-accent" /></span>
      </motion.div>
    </section>
  );
}

function Float({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="anim-float" style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
