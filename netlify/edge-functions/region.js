/**
 * Tutee Connect Australia: India or UAE version of the page, by the visitor's country.
 *
 * Netlify runs this at the edge before the page is sent. It reads the visitor's country from Netlify's own
 * geolocation (context.geo, from the IP address) and adds data-region to the <html> tag:
 *   data-region="ae"  visitors in the United Arab Emirates
 *   data-region="in"  everyone else: India, the rest of the world, and anyone whose location is unknown
 * The page's CSS and script read that attribute (see "India / UAE" in index.html and index.js), so the right
 * version is on screen from the first paint. Nothing is stored and no cookie is set.
 *
 * ?region=ae or ?region=in overrides the location, for checking either version from anywhere.
 * No dependencies; Netlify picks this file up from netlify/edge-functions/ with the path list below.
 */
export default async (request, context) => {
  const res = await context.next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;

  let region = 'in';
  try {
    const q = new URL(request.url).searchParams.get('region');
    if (q === 'ae' || q === 'in') region = q;
    else if (context.geo && context.geo.country && context.geo.country.code === 'AE') region = 'ae';
  } catch (e) { region = 'in'; }

  const html = await res.text();
  const out = html.replace(/<html(?![^>]*data-region)([^>]*)>/i, '<html$1 data-region="' + region + '">');
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  headers.delete('etag');
  headers.set('cache-control', 'public, max-age=0, must-revalidate');
  return new Response(out, { status: res.status, statusText: res.statusText, headers });
};

export const config = { path: ['/', '/index.html', '/scenes.html'] };
