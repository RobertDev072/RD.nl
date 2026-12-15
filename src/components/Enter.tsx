import type { CSSProperties, ReactNode } from 'react';

// Server-componenten voor content boven de vouw. Ze animeren met CSS (zie globals.css), zodat de
// tekst direct bij de eerste paint zichtbaar wordt en niet op het laden van JavaScript wacht.
// Onder de vouw blijft <Reveal> (framer-motion, bij scrollen) gewoon in gebruik.

export function Enter({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`anim-fade-up ${className}`} style={{ animationDelay: `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Kop die woord voor woord omhoog komt. Woorden tussen *sterretjes* krijgen het script-accent. */
export function HeroTitle({ text, className, as = 'h1', delay = 0 }: { text: string; className?: string; as?: 'h1' | 'h2'; delay?: number }) {
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const accent = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className={'anim-rise inline-block ' + (accent ? 'script px-[0.04em] text-[1.18em] leading-[0.8]' : '')}
              style={{ animationDelay: `${delay + i * 0.05}s` }}
            >
              {clean}
            </span>
            {i < words.length - 1 ? '\u00a0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
