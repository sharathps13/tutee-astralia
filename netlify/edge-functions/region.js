/**
 * Tutee Connect Australia: India or UAE version of the page.
 *
 * The site has two addresses for one page (see _redirects): /in (India, Chennai office, also the rest of the
 * world) and /uae (UAE, Dubai office). Netlify runs this at the edge before the page is sent:
 *   - it adds data-region="in" or "ae" to the <html> tag, by the address; on any other address it falls back to
 *     ?region=ae|in, then the visitor's own choice (cookie tc_uae / tc_india, set by assets/js/region-boot.js),
 *     then the visitor's country from Netlify's geolocation (the UAE gets "ae", everyone else "in");
 *   - on /uae it swaps in that version's canonical link, og:url, title and descriptions, so each address is its own
 *     page in search results and link previews (the HTML carries the India ones).
 * The page's CSS and scripts read data-region, so the right version is on screen from the first paint.
 * This function stores nothing. No dependencies.
 */
const UAE = {
  title: 'Study in Australia from the UAE (2027) | Dubai Counsellors, CRICOS Universities, Subclass 500 & 485 Visa — Tutee Connect',
  description: 'Study in Australia from Dubai, Abu Dhabi, Sharjah or any emirate: free guidance from our Dubai counsellors on CRICOS universities, courses and fees, the Subclass 500 Genuine Student visa, funds proof and the Subclass 485 stay-back.',
  ogTitle: 'Study in Australia from the UAE with Tutee Connect',
  ogDescription: 'Free consultation with our Dubai team: universities, courses, fees and the Subclass 500 student visa.',
};

export function regionFor(url, cookie, country) {
  let path = '';
  try { path = new URL(url).pathname.replace(/\/+$/, '').toLowerCase(); } catch (e) { path = ''; }
  if (path === '/uae') return 'ae';
  if (path === '/in') return 'in';
  try {
    const q = new URL(url).searchParams.get('region');
    if (q === 'ae' || q === 'in') return q;
  } catch (e) { /* bad address */ }
  const chosen = /(?:^|;\s*)tc_(india|uae)=1/.exec(cookie || '');
  if (chosen) return chosen[1] === 'uae' ? 'ae' : 'in';
  return country === 'AE' ? 'ae' : 'in';
}

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function rewrite(html, region, path) {
  let out = html.replace(/<html(?![^>]*data-region)([^>]*)>/i, '<html$1 data-region="' + region + '">');
  if (path === '/uae') {
    out = out
      .replace(/(<link rel="canonical" href="[^"]*?)\/in"/, '$1/uae"')
      .replace(/(<meta property="og:url" content="[^"]*?)\/in"/, '$1/uae"')
      .replace(/<title>[^<]*<\/title>/, '<title>' + attr(UAE.title) + '</title>')
      .replace(/(<meta name="description" content=")[^"]*"/, '$1' + attr(UAE.description) + '"')
      .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + attr(UAE.ogTitle) + '"')
      .replace(/(<meta name="twitter:title" content=")[^"]*"/, '$1' + attr(UAE.ogTitle) + '"')
      .replace(/(<meta property="og:description" content=")[^"]*"/, '$1' + attr(UAE.ogDescription) + '"')
      .replace(/(<meta name="twitter:description" content=")[^"]*"/, '$1' + attr(UAE.ogDescription) + '"')
      .replace(/(<meta property="og:locale" content=")[^"]*"/, '$1en_AE"');
  }
  return out;
}

export default async (request, context) => {
  const res = await context.next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html') || res.status >= 300) return res;

  let region = 'in', path = '';
  try {
    path = new URL(request.url).pathname.replace(/\/+$/, '').toLowerCase();
    region = regionFor(request.url, request.headers.get('cookie') || '', context.geo && context.geo.country && context.geo.country.code);
  } catch (e) { region = 'in'; }

  const out = rewrite(await res.text(), region, path);
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('vary', 'cookie');
  headers.set('cache-control', 'public, max-age=0, must-revalidate');
  return new Response(out, { status: res.status, statusText: res.statusText, headers });
};

export const config = { path: ['/in', '/uae', '/', '/index.html'] };
