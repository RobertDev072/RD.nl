'use client';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';

// Scroll-animaties zonder framer-motion, als progressive enhancement:
// - In de server-HTML is alles gewoon zichtbaar (goed voor crawlers, LCP en bezoekers zonder JavaScript).
// - Na het laden verbergen we alleen elementen die nog onder de vouw staan, en tonen ze met dezelfde
//   fade/blur/slide zodra ze in beeld scrollen. Wat al in beeld staat, blijft staan (geen flits, geen vertraagde LCP).
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type State = 'static' | 'hidden' | 'shown';

function useReveal<T extends HTMLElement>(margin = '-12% 0px') {
  const ref = useRef<T>(null);
  const [state, setState] = useState<State>('static');
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // al in beeld: niet animeren
    setState('hidden');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState('shown'); io.disconnect(); }
    }, { rootMargin: `0px 0px ${margin.split(' ')[0]} 0px` });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return { ref, state };
}

export function Reveal({ children, delay = 0, y = 28, className, style, ...rest }: { children: ReactNode; delay?: number; y?: number } & HTMLAttributes<HTMLDivElement>) {
  const { ref, state } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className} data-reveal={state} style={{ ...style, '--rv-delay': `${delay}s`, '--rv-y': `${y}px` } as CSSProperties} {...rest}>
      {children}
    </div>
  );
}

/** Kop die woord voor woord onthult bij scrollen. Woorden tussen *sterretjes* krijgen het script-accent. */
export function SplitHeading({ text, className, as = 'h2', delay = 0 }: { text: string; className?: string; as?: 'h1' | 'h2'; delay?: number }) {
  const { ref, state } = useReveal<HTMLHeadingElement>('-10% 0px');
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag ref={ref} className={className} data-reveal-words={state} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const accent = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span className={'rv-word inline-block ' + (accent ? 'script px-[0.04em] text-[1.18em] leading-[0.8]' : '')} style={{ '--rv-delay': `${delay + i * 0.06}s` } as CSSProperties}>
              {clean}
            </span>
            {i < words.length - 1 ? '\u00a0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
