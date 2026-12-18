'use client';
import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { waLink, WA_VOORBEELD, WA_LABEL } from '@/lib/site';

// Vaste WhatsApp-knop rechtsonder, zichtbaar na het eerste scherm. Niet op voorbeeldontwerpen en admin.
export default function FloatingContact() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname === '/' || pathname.startsWith('/voor/') || pathname.startsWith('/admin')) return null;

  return (
    <a
      href={waLink(WA_VOORBEELD)}
      aria-label={WA_LABEL}
      title={WA_LABEL}
      className={'fixed z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-glow transition-all duration-500 hover:-translate-y-0.5 hover:bg-accent-600 ' + (show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0')}
      style={{ right: 'max(20px, env(safe-area-inset-right, 0px))', bottom: 'max(20px, env(safe-area-inset-bottom, 0px))' }}
      tabIndex={show ? 0 : -1}
    >
      <MessageCircle size={24} strokeWidth={1.8} />
    </a>
  );
}
