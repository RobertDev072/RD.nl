import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Deelafbeelding (Open Graph / WhatsApp / LinkedIn) per pagina, in de Lorvex-huisstijl:
// zwart vlak, wit logo, titel van de pagina. Gebruik: /og?title=...&kicker=...
// Lettertype: Mona Sans (SIL Open Font License, zie src/assets/fonts/OFL-LICENSE.txt).

const STEM = 'M28 0V64Q28 72 36 72H28L0 100V33Q0 28 3.5 24.5Z';
const FOOT = 'M33 72H105L84 93Q77 100 68 100H5Z';
const WORD = 'M0 0h10v80h62v10h-72zM126.0 45a50.5 46 0 1 0 101 0a50.5 46 0 1 0 -101 0zM136.5 45a40 35.5 0 1 1 80 0a40 35.5 0 1 1 -80 0zM287 0h10v90h-10zM297 0h36a28 28 0 0 1 0 56h-36v-10h36a18 18 0 0 0 0 -36h-36zM322.4 46h12l32.6 44h-12zM421 0h11.3l36.7 78.6l36.7 -78.6h11.3l-42 90h-12zM575 0h70v10h-70zM575 40h70v10h-70zM575 80h70v10h-70zM701 0h12l76 90h-12zM777 0h12l-76 90h-12z';
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 945.5 90" fill="#FFFFFF"><g transform="scale(0.9)"><path d="${STEM}"/><path d="${FOOT}" opacity="0.8"/></g><rect x="124.5" y="0" width="2" height="90" opacity="0.35"/><path transform="translate(156.5 0)" d="${WORD}"/></svg>`;
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(LOGO).toString('base64')}`;

const clean = (v: string | null, fallback: string, max: number) => (v || fallback).replace(/\s+/g, ' ').trim().slice(0, max);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = clean(searchParams.get('title'), 'Lorvex, webbureau in Alkmaar', 110);
  const kicker = clean(searchParams.get('kicker'), 'Webbureau in Alkmaar', 70);
  const dir = join(process.cwd(), 'src/assets/fonts');
  const [semibold, medium] = await Promise.all([
    readFile(join(dir, 'mona-sans-latin-600-normal.woff')),
    readFile(join(dir, 'mona-sans-latin-500-normal.woff'))
  ]);
  const size = title.length > 70 ? 58 : title.length > 42 ? 70 : 84;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0B0B0B', color: '#FFFFFF', padding: '68px 80px', fontFamily: 'Mona Sans' }}>
        <div style={{ position: 'absolute', top: -220, right: -160, width: 620, height: 620, borderRadius: 620, background: 'rgba(255,255,255,0.08)', filter: 'blur(90px)', display: 'flex' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori rendert alleen <img> */}
          <img src={LOGO_SRC} width={340} height={32} alt="Lorvex" />
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 500, color: 'rgba(255,255,255,0.6)' }}>lorvex.nl</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 500, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)' }}>{kicker}</div>
          <div style={{ display: 'flex', marginTop: 22, fontSize: size, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.5, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: 26, fontSize: 25, fontWeight: 500, color: 'rgba(255,255,255,0.72)' }}>
          <div style={{ display: 'flex' }}>Lorvex, webbureau in Alkmaar</div>
          <div style={{ display: 'flex' }}>Gratis voorbeeldontwerp · website vanaf €350</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Mona Sans', data: semibold, weight: 600, style: 'normal' },
        { name: 'Mona Sans', data: medium, weight: 500, style: 'normal' }
      ]
    }
  );
}
