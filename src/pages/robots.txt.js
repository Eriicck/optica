// Genera robots.txt con la dirección real de la web (sale de PUBLIC_SITE_URL en .env)
export function GET({ site }) {
  const sitemap = new URL('sitemap-index.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\nDisallow: /carrito\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
