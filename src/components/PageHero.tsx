import type { ReactNode } from 'react';
import { Enter, HeroTitle } from './Enter';

export default function PageHero({ eyebrow, title, intro, children }: { eyebrow: ReactNode; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-[76px]">
      <div aria-hidden className="absolute inset-0 bg-grid" />
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[70vh] w-[70vh] rounded-full bg-haze/50 blur-[130px]" />
      <div className="wrap relative pb-[clamp(56px,8vw,120px)] pt-[clamp(64px,10vw,150px)]">
        <Enter><p className="eyebrow">{eyebrow}</p></Enter>
        <HeroTitle text={title} className="display mt-6 max-w-[18ch] text-[clamp(48px,7vw,124px)]" />
        {intro && <Enter delay={0.15}><p className="lead mt-8 max-w-[58ch]">{intro}</p></Enter>}
        {children && <Enter delay={0.25} className="mt-10">{children}</Enter>}
      </div>
    </section>
  );
}
