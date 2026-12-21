/** @type {import('next').NextConfig} */

// Beveiligingsheaders voor alle pagina's. HTTPS en HSTS regelt Vercel op het domein zelf.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
];

// Korte, logische adressen die mensen (en andere sites) kunnen gebruiken. Ze sturen permanent
// door naar de bestaande pagina's, zodat er geen dubbele content ontstaat.
const aliases = [
  ['/website-laten-maken-alkmaar', '/diensten/websites-laten-maken'],
  ['/website-laten-maken', '/diensten/websites-laten-maken'],
  ['/webshop-laten-maken-alkmaar', '/diensten/webshop-laten-maken'],
  ['/webshop-laten-maken', '/diensten/webshop-laten-maken'],
  ['/crm-systeem-op-maat', '/diensten/crm-systeem-op-maat'],
  ['/erp-systeem-op-maat', '/diensten/erp-systeem-op-maat'],
  ['/ai-automatisering', '/diensten/ai-automatisering'],
  ['/online-bestellen-zonder-commissie', '/'],
  ['/diensten/online-bestellen-zonder-commissie', '/'],
  ['/over-lorvex', '/over'],
  ['/blog', '/kennisbank'],
  ['/website-laten-maken-heerhugowaard', '/kennisbank/website-laten-maken-heerhugowaard'],
  ['/website-laten-maken-heiloo', '/werkgebied#heiloo'],
  ['/website-laten-maken-bergen', '/werkgebied#bergen'],
  ['/website-laten-maken-castricum', '/werkgebied#castricum'],
  ['/website-laten-maken-schagen', '/werkgebied#schagen'],
  ['/website-laten-maken-den-helder', '/werkgebied#den-helder']
];

// Adres van de inlogpagina van Lorvex Bestellen. De knop gaat er rechtstreeks heen en /inloggen stuurt al vóór het
// tonen van een pagina door. Zonder (geldige) variabele toont /inloggen de contactpagina uit src/app/inloggen.
function bestellenLogin() {
  try {
    const url = new URL('/inloggen', process.env.LORVEX_BESTELLEN_URL);
    return url.protocol === 'https:' ? url.href : '';
  } catch { return ''; }
}
const loginUrl = bestellenLogin();

const nextConfig = {
  reactStrictMode: true,
  env: { LORVEX_LOGIN_URL: loginUrl },
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Afbeeldingen in /public hebben geen hash in de naam: een dag vers, daarna op de achtergrond verversen.
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      { source: '/llms.txt', headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' }] }
    ];
  },
  async redirects() {
    return [
      ...aliases.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...(loginUrl ? [{ source: '/inloggen', destination: loginUrl, permanent: false }] : [])
    ];
  }
};
export default nextConfig;
