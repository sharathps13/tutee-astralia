/* Tutee Connect Australia: which version of the page a visitor sees, India ("in") or UAE ("ae").
   Runs in <head>, before the first paint, so the right offices, numbers and copy are on screen from the start
   (the page's CSS shows <span data-r="in"> or <span data-r="ae"> by <html data-region>).

   Order: the address /uae or /in, then ?region=ae / ?region=in in the address (or earlier in the same visit), then the visitor's own choice from the
   "See our UAE page" / "See our India page" links (a cookie, tc_uae or tc_india, kept for 180 days; the edge
   function netlify/edge-functions/region.js reads the same cookie), then the visitor's country as the edge
   function found it, then a Dubai time zone, else India.

   The links remember the choice and open the other version (/uae or /in) in a new tab; inside a preview frame they
   reload the page in the other version instead. */
(function () {
  var D = document, root = D.documentElement, DAYS_180 = 180 * 24 * 60 * 60;
  function saved() {
    try { var m = /(?:^|;\s*)tc_(india|uae)=1/.exec(D.cookie || ''); if (m) return m[1] === 'uae' ? 'ae' : 'in'; } catch (e) {}
    try { var l = localStorage.getItem('tc-region'); if (l === 'ae' || l === 'in') return l; } catch (e) {}
    return '';
  }
  function byTimeZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Dubai' ? 'ae' : 'in'; } catch (e) { return 'in'; }
  }
  function remember(r) {
    var end = '; path=/; samesite=lax' + (location.protocol === 'https:' ? '; secure' : '');
    try {
      D.cookie = (r === 'ae' ? 'tc_uae' : 'tc_india') + '=1; max-age=' + DAYS_180 + end;
      D.cookie = (r === 'ae' ? 'tc_india' : 'tc_uae') + '=; max-age=0' + end;
    } catch (e) {}
    try { localStorage.setItem('tc-region', r); } catch (e) {}
    try { sessionStorage.removeItem('tc-region-q'); } catch (e) {}
  }
  var q = '';
  try { q = new URLSearchParams(location.search).get('region') || ''; } catch (e) {}
  /* an ad's ?region= holds for the whole visit, also after the universities explorer and back (those links carry no
     query string); the region links clear it */
  try {
    if (q === 'ae' || q === 'in') sessionStorage.setItem('tc-region-q', q);
    else { var sq = sessionStorage.getItem('tc-region-q'); if (sq === 'ae' || sq === 'in') q = sq; }
  } catch (e) {}
  var server = root.getAttribute('data-region');
  var region = (q === 'ae' || q === 'in') ? q : (saved() || ((server === 'ae' || server === 'in') ? server : byTimeZone()));
  /* the address names the version: /uae is the UAE page, /in the India page (Netlify serves index.html at both,
     see _redirects); it is kept for the visit so the universities page and its links follow it */
  var byPath = '';
  try { var pth = location.pathname.replace(/\/+$/, ''); byPath = /\/uae$/i.test(pth) ? 'ae' : /\/in$/i.test(pth) ? 'in' : ''; } catch (e) {}
  if (byPath) { region = byPath; try { sessionStorage.setItem('tc-region-q', byPath); } catch (e) {} }
  root.setAttribute('data-region', region);

  /* "See our UAE page" / "See our India page": remember the choice and open the page again in that version */
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-set-region]');
    if (!a) return;
    var r = a.getAttribute('data-set-region') === 'ae' ? 'ae' : 'in';
    var framed = true;
    try { framed = window.self !== window.top; } catch (x) {}
    // on the website the link is /uae or /in and opens that version in a new tab; this tab stays as it is
    if (!framed && /^\/(in|uae)$/.test(a.getAttribute('href') || '')) { remember(r); return; }
    e.preventDefault();
    remember(r);
    root.setAttribute('data-region', r);
    if (framed) { location.reload(); return; }   // a preview frame: keep its address exactly as it is
    var url = location.href;
    try { var u = new URL(location.href); u.searchParams.delete('region'); u.hash = ''; url = u.href; } catch (x) {}
    location.replace(url);
  });

  window.tcRegion = { get: function () { return root.getAttribute('data-region') === 'ae' ? 'ae' : 'in'; } };

  /* While the page's script sets the sections up, they stay hidden behind the intro curtain, so nothing jumps on
     screen as they take their final shape: tc-hx holds the hero on phones until it is built, tc-boot holds the
     sections below it until the script has finished (index.js removes both; the curtain itself waits for the
     script, as it always has). The timer matches the curtain's own 2.6 s, in case the script is slow or fails. */
  root.classList.add('tc-boot', 'tc-hx');
  setTimeout(function () { root.classList.remove('tc-boot', 'tc-hx'); }, 2600);
})();
