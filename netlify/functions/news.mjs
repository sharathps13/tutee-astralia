/**
 * Tutee Connect Australia: GET /api/news → the latest study-in-Australia headlines for the live news band
 * (the "LIVE · Australia study news" ticker after Why Australia; its script is the "live news band" block at the
 * end of index.js and index_au.js).
 *
 * Netlify Functions v2 (ESM), zero dependencies (Node 18+ global fetch), no keys.
 *
 * It reads Google News' public RSS search feed (English, India edition) for Australia's international-student and
 * student-visa news, keeps the headlines that are about study, visas or universities in Australia, removes
 * duplicates, and returns the newest 14:
 *
 *   { success: true, updated: ISO date, items: [{ title, source, link, date }] }
 *
 * Links are Google News article links (they open the publisher's page). Nothing about the visitor is sent
 * anywhere: the function makes the same request for everyone, and the answer is cached for 10 minutes in the
 * browser and 15 at Netlify's CDN. If the feed can't be reached it answers { success: false } and the band shows
 * links to the official news pages instead.
 *
 * Served at /api/news by the `config` export at the bottom of this file.
 */

export const QUERY = 'Australia "international students" OR "student visa" when:30d';
export const FEED = 'https://news.google.com/rss/search?q=' + encodeURIComponent(QUERY) + '&hl=en-IN&gl=IN&ceid=IN:en';
const TIMEOUT_MS = 8000;
const MAX = 14;

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function decode(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') {
        const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
      }
      return ENT[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}
function tag(xml, name) {
  const m = xml.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
  return m ? decode(m[1]) : '';
}

/** Every <item> in the feed as { title, source, link, date }. Exported for local tests. */
export function parse(xml) {
  const out = [];
  for (const m of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const x = m[1];
    const source = tag(x, 'source').slice(0, 60);
    let title = tag(x, 'title');
    // Google News ends each title with " - Publisher"
    if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3)).trim();
    const link = tag(x, 'link');
    const when = Date.parse(tag(x, 'pubDate'));
    if (!title || !/^https:\/\//i.test(link)) continue;
    out.push({ title: title.slice(0, 220), source: source || 'News', link, date: Number.isFinite(when) ? new Date(when).toISOString() : null });
  }
  return out;
}

const RELEVANT = /student|visa|universit|international|graduate|education|migra|study|studies|campus|scholarship|enrol|tuition|tafe|\bvet\b|course|degree|\b485\b|\b500\b/i;
// the feed also brings other countries' visa news; keep the headlines that are about Australia
const AUSTRALIA = /australia|aussie|\bnsw\b|new south wales|victoria|queensland|tasmania|sydney|melbourne|brisbane|perth|adelaide|canberra|hobart|darwin|\bsubclass\b|\b485\b/i;

/** Only study/visa/university headlines, newest first, no repeats. Exported for local tests. */
export function pick(items, max = MAX) {
  const seen = new Set();
  return items
    .filter((i) => RELEVANT.test(i.title) && AUSTRALIA.test(i.title))
    .filter((i) => {
      const k = i.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 70);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => (Date.parse(b.date || 0) || 0) - (Date.parse(a.date || 0) || 0))
    .slice(0, max);
}

function json(body, status, cache) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache,
      'Netlify-CDN-Cache-Control': cache === 'no-store' ? 'no-store' : 'public, durable, s-maxage=900, stale-while-revalidate=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export default async (req) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return json({ success: false, error: 'Method not allowed' }, 405, 'no-store');
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(FEED, {
      signal: ac.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TuteeConnectNews/1.0)',
        Accept: 'application/rss+xml, application/xml;q=0.9, */*;q=0.5',
      },
    });
    if (!r.ok) throw new Error('feed ' + r.status);
    const items = pick(parse(await r.text()));
    if (!items.length) throw new Error('no headlines');
    return json({ success: true, updated: new Date().toISOString(), items }, 200, 'public, max-age=600');
  } catch (e) {
    return json({ success: false, items: [] }, 502, 'no-store');
  } finally {
    clearTimeout(timer);
  }
};

export const config = { path: '/api/news' };
