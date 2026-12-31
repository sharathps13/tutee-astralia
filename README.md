# Tutee Connect — Study in Australia

The Australia landing page for Tutee Connect (Study | Immigration): a dark
"midnight" one-page site with live city clocks, a city-match tool, the 5-step
route, the post-study pathway, intake planner, QS 2027 universities, loan
partners, stories, FAQ, the Tutee AI chat and a free-consultation form
("Tell us about you", sent to /api/enquiry). Plain static files: no build step, nothing to
install.

## Files

```
index.html                    the landing page (inline CSS, loads libs.js + index.js)
index.js                      everything the page does
libs.js                       bundled libraries (GSAP + ScrollTrigger + Flip, SplitType,
                              canvas-confetti, Atropos, Lenis, CountUp, simplex-noise)
tsparticles.slim.bundle.min.js  star background, loaded only on capable desktops
universities.html             University Explorer (QS 2027, top 30) + universities.js
logo.png, mark.png            Tutee Connect logo and round mark
assets/img/icons/              favicons (favicon.ico, 32/192 px PNG, apple-touch-icon)
assets/tutee-connect-dubai.vcf the Dubai contact card the Botim card offers on phones
hero-*.webp, city-*.webp      photos; the -m.webp files are smaller copies for phones
img/aus-*.webp                Destinations reel photos
partners/                     loan partner logos
netlify.toml                  Netlify settings and security headers
_redirects                    /in and /uae, and the home page's routing by choice and country
netlify/edge-functions/region.js  marks the page India or UAE and sets the /uae head tags
netlify/functions/enquiry.mjs the enquiry form's endpoint (/api/enquiry)
serve.py                      local preview server
```

`assets/` (apart from `assets/js/region-boot.js`, `assets/js/tc-reviews.js`, `assets/img/` and the
.vcf) belongs to the previous version of the page. The new pages don't use them; they are left in place so nothing else
breaks and can be removed later.

## Preview locally

```bash
python3 serve.py          # http://localhost:8000
```

or double-click `Start Local Server.command` (Mac).

## Deploying

Netlify runs `scripts/netlify-build.sh`, then publishes the folder (`publish = "."`).

`netlify.toml` changed for this version: the Content-Security-Policy now
allows Google Fonts (`fonts.googleapis.com` for the stylesheet,
`fonts.gstatic.com` for the font files) and blob workers (`worker-src 'self'
blob:`, used by the confetti library). Scripts stay strict
(`script-src 'self'`): the pages have no inline scripts or inline event
handlers. `netlify.toml` is edited in this repository; don't run
`_tooling/install_netlify.py`, which would put the old shared copy back.

### Search, social and security setup

- **Absolute URLs are filled in at deploy time.** The canonical links, `og:url`, `og:image`
  and the JSON-LD in `index.html` and `universities.html` sit inside `<!--seo:abs … -->`
  comments with a `{{SITE}}` placeholder. The build command, `scripts/netlify-build.sh`, turns
  them into real tags using `SITE_URL` if it is set in Netlify, otherwise Netlify's `URL`. It
  also writes `sitemap.xml` (`/` and `/universities.html`), adds the `Sitemap:` line to
  `robots.txt`, sets deploy previews and branch deploys to `noindex`, and leaves the
  `Claude outputs/` screenshots (about 16 MB) out of the published site. If no address is
  available, the deploy still succeeds and the tags stay commented out.
- **Set `SITE_URL`** (for example `https://australia.tuteeconnect.com`, no trailing slash) once
  the domain is final.
- **Social image:** `img/og-study-in-australia.jpg`, a 1200×630 logo card. The site's photos are
  CC BY / CC BY-SA and need a visible credit, which a share card can't show.
- **Preview page not published:** `tutee-australia-preview.html` returns the 404 page in
  production. Its form needs an inline script, which the CSP blocks, so the browser fell
  back to a plain GET submission that put the visitor's name, email, phone number and
  message in the URL, and the enquiry went nowhere. The form now also has
  `method="post"`, so it can't put the fields in a URL wherever the file is served. The
  file stays in the repository for local review.
- **Hidden:** `README.md`, `netlify/`, `scripts/`, `serve.py` and the dotfiles return 404.
- **Legacy enquiry endpoint:** the current page books calls through WhatsApp and doesn't use
  `/api/enquiry`. On the live site it returns 404, because the redirect in `netlify.toml`
  points at `/.netlify/functions/enquiry`, an address a function with its own `config.path`
  no longer answers on. The function is still deployed, though: the redirect matches only
  the lowercase path, and `/API/enquiry` reaches it, but the function now answers every
  spelling other than the exact `/api/enquiry` with a 404, so nothing reaches its code. It
  couldn't send anything anyway while no email key is set for this site, so leave
  `RESEND_API_KEY` unset here. Delete
  `netlify/functions/enquiry.mjs` and the redirect together when you're ready; don't copy
  the redirect to another site (it broke the Malaysia form).
- **Runtime and URLs:** `netlify.toml` pins Node 24 (Node 20 reached end-of-life in April
  2026, Node 22 does in April 2027) and turns Pretty URLs off, so links are served exactly
  as written (`.html`), matching the canonical URLs and the sitemap.
- **CSP:** `connect-src 'self'`. No page contacts Supabase any more.
- **Directory links:** `universities.html` and `universities.js` link home as `./` (the
  canonical URL), and the booking buttons go to `./#book`. They used to point at `#enquire`,
  a section that only exists in the old preview design, so visitors landed at the top of
  the page instead of the booking form.
- **Phone layout shift:** below 768px, `index.js` turns the hero into a full-screen story and
  the cities section into a swipe carousel. The first paint used to show the desktop
  arrangement, so the whole screen jumped when the script ran (Lighthouse mobile CLS 1).
  `index.html` now carries the `hx-story` class and the place chip from the start, and a
  phone-only CSS block at the end of the `<style>` keeps the cities pin plain and reserves
  the numbers ticker's space until the script has run; `index.js` reuses the chip instead
  of inserting a new one. The finished layout is unchanged, and desktop and tablet are
  untouched.
- **WhatsApp hand-offs carry no name or number:** the booking chat, the hidden backup form
  and Tutee AI open `wa.me` with a generic greeting; the booking message adds only the study
  level, intake and city. WhatsApp already shows us the sender's number and profile name,
  and a prefilled link is kept in browser history and reaches WhatsApp's servers before it's
  sent. The chat still asks for a name and number, which now stay on the page.

### Answer engines (AEO / GEO), December 2026

- **Key facts for crawlers that don't run JavaScript** (GPTBot, ClaudeBot, PerplexityBot): the
  "Key facts" section (`#glance`, just above the FAQ) is plain HTML: the "Study in Australia at a
  Glance (2027)" table, plus collapsible `<details>` lists of the 8 cities, the 9 services and the
  8-year pathway (both routes). Below the Tutee Answers panel, `#quick-answers` holds 9 more
  `<details>` questions. The interactive widgets are unchanged; this copy is generated from the
  same data as `index.js` (`CITIES`, `U`, `SV`, `ST`, `VS`), so **when you change those arrays or a
  visa figure, update `index.html` too**.
- **Structured data:** `FAQPage` and `HowTo` JSON-LD are plain `<script type="application/ld+json">`
  blocks in the head (no URLs needed). The `WebSite`/`WebPage`, `EducationalOrganization` (Chennai
  and Dubai offices, numbers as on tuteeconnect.com), `Service` and `BreadcrumbList` blocks use
  `{{SITE}}` and are switched on by the build like the canonical link. The FAQPage text must match
  the visible Quick Answers word for word.
- **Freshness:** `article:modified_time` and the WebPage `dateModified` are set by hand; bump both
  when the figures are re-checked (last checked against Home Affairs on 2026-12-21).
- **Breadcrumb:** "Study Abroad" points at `https://www.tuteeconnect.com/#study-abroad` because the
  main site has no study-abroad page yet; change it when one exists.
- `robots.txt` allows all crawlers, AI crawlers included.

### Footer, exit card, testimonials, India/UAE (December 2026)

- **Footer:** the Singapore page's footer (sgtutee.netlify.app), copied rule for rule. Its CSS is the
  block after "Footer and exit card" at the end of the `<style>` in `index.html`, scoped to `.tcf` so the
  light footer and the dark page can't affect each other. Fonts: Quicksand and Fraunces from Google Fonts.
  Flags: `assets/img/flags/*.svg` (copied from the Singapore site, byte for byte). Logo:
  `assets/img/brand/tc-logo-320.webp` / `-640.webp`, cut from `assets/img/logo/logo.png`. Every
  destination chip links to that country's landing page.
- **Exit card ("Wait! Are you sure you want to go?"):** the Singapore `sg-leave.js` card, at the end of
  `index.js`. It opens only when the pointer moves up and out through the top of the browser window
  (towards the tab bar or close button), on desktop only; once per visit, not in the first 6 seconds, and
  never once the booking chat is finished. Browsers don't allow a page to restyle their
  own "Leave site?" dialog, so the page doesn't trigger that dialog at all.
- **Student stories:** the five testimonials published on www.tuteeconnect.com (verbatim, `TT` in
  `index.js`) in the sticky-note wall. Google reviews from `/api/reviews` fill the remaining notes once
  `GOOGLE_PLACES_API_KEY` is set in Netlify.
- **India / UAE versions:** `netlify/edge-functions/region.js` reads the visitor's country (Netlify
  geolocation) and adds `data-region="ae"` to `<html>` for the UAE, `data-region="in"` for everyone else
  (India, the rest of the world, unknown). In the HTML, wording that differs sits in
  `<span data-r="in">` / `<span data-r="ae">` pairs; in `index.js`, `TCRG` holds the phone/WhatsApp
  number, home time zone, the ticket's origin and the Tutee AI wording. UAE visitors get +971 50 208 8099,
  Dubai first, clocks against Dubai time and a ticket from UAE. Search engines see the India version.
  To preview: add `?region=ae` (or `?region=in`) to the address.
- **Students guided:** 10,000+ everywhere (hero, ticker, footer).

### Phone layouts (December 2026)

Chosen per section from three options each; phones only (767px wide or less), the desktop page is unchanged.
The CSS is the `<style id="mx6">` block before `</head>`; the JS is in the "phone pages" block of `index.js`


| Section | Phone layout |
|---|---|
| Hero | Full-screen photo story (unchanged) |
| Destinations | Six photo tabs above one postcard card; tap a tab to open it (swipe the card for the next place) |
| Why Australia | Four number tabs above one steady card |
| Cities, Stories | Unchanged |
| City match | Tap chips; the top match card and the next two update; "See all 8 cities" |
| Services | Stage accordion; closed stages list their services |
| The route | Five-step stepper with Back / Next |
| Pathway to PR | Timeline with the route switch; every stage shows its years and one line |
| Intakes | Countdown to day one and a tickable deadline checklist with Google Calendar links (same state as the boarding pass) |
| Universities | Top five, then "show all"; lender logo wall |
| News | Stacked list; topic chips appear when there are stories to filter |
| Key facts | Fact tiles; tap one for the full sentence (the table stays in the HTML for search engines) |
| FAQ | Topic chips and a short list; the answer and the Quick Answers slide up in a sheet |
| Book a call | The chat fills the screen |

### Live news band, India / UAE switch and fixes (December 2026)

- **Live news band:** the old "What's new down under" section is now a slim ticker after Why Australia, like the
  Singapore page: a red "LIVE · Australia study news" pill and headlines that glide sideways (pause on hover,
  focus, off screen; no motion with reduced motion). Headlines come from **`netlify/functions/news.mjs`**, served
  at `/api/news`: it reads Google News' public RSS search for Australia's international-student and student-visa
  news, keeps the headlines about study, visas or universities in Australia, and returns the newest 14 (cached
  10 minutes in the browser, 15 at Netlify's CDN). No keys and no environment variables. If it can't be reached the
  band shows links to Home Affairs, Study Australia and the Department of Education. Inside the Claude preview the
  band reads the artifact's `news` collection instead.
- **India / UAE switch** (as on the Ireland page): "In the UAE? See our UAE page" on the India version and
  "Not in the UAE? See our India page" on the UAE version, in the footer under "We reply within one working day"
  and in the menu (computer and phone). The link remembers the choice in a cookie (`tc_uae` or `tc_india`,
  180 days) and reloads the page in that version. **`assets/js/region-boot.js`** (in `<head>`, before the first
  paint) picks the version: `?region=` in the address, then that cookie, then the country from the edge function,
  then a Dubai time zone, else India. `netlify/edge-functions/region.js` reads the same cookie before the country.
- **Why Australia and Postcards on phones:** a row of tabs (numbers / photos) above one steady card; tapping a tab
  opens that item in the card, and nothing moves under the finger. The postcard card also swipes to the next place.
- **Services:** a service opens only on click (no hover-to-open); a click outside, the close button or Escape
  closes it.
- **The route on phones:** the five-step stepper is built whenever the phone layout is on, so it also appears when
  the page loads wide and is then narrowed.
- **Footer colours:** the footer keeps the Singapore layout but now uses the page's own colours (night ink
  background, bone text, saffron accents and buttons, the logo on a cream card).
- **Spacing:** less space between sections (desktop padding about two thirds of before; on phones sections no
  longer stretch to a full screen each).
- **Phones:** the Why Australia card also swipes to the next / previous number; on the pathway timeline each
  stage's circle fills (and the line with it) as it scrolls past, and empties again when scrolling back up.
- **Phone hero and menu:** the hero is the "magazine cover" (headline on top, place thumbnails, one glass panel
  with the intro, main button and four numbers); the phone menu uses the UK page's layout (a "Free evaluation"
  bar, two-column section cards with icon, number and one line, the India / UAE line, Call / Email / WhatsApp).
- **Exit card:** only on desktop, only when the pointer moves up and out through the top of the browser window
  (towards the tabs or the close button). Never on phones or tablets, never when switching back to the tab, never
  inside a preview frame; once per visit.

### Speed and smoothness (24 December 2026)

Nothing on screen changed; the same layout was checked element by element at phone, tablet, 4:3, 16:10, 16:9 and
5:4 sizes.
- **Start-up in short pieces:** `index.js` used to set every section up in one go (well over a
  second on a mid-range phone, during which the page could not scroll or respond). The start-up now runs the same
  steps in the same order in slices of about 10 ms, letting the browser paint and respond between them; the hero
  (and the lite-mode switch it reads) is set up first because it shares nothing with the other sections. The
  steps are generated: the readable source sits in each function as before, and the queue wrapper is the
  `__tcQ.push(function(){ ... })` lines. The intro curtain still lifts only when every section is ready.
- **Nothing jumps while it starts:** `assets/js/region-boot.js` adds two classes to `<html>` before the first
  paint: `tc-hx` keeps the phone hero hidden until it has its final shape, `tc-boot` keeps the sections below it
  hidden until the start-up has finished (both behind the curtain; a 2.6 s timer clears them if the script fails).
- **Pictures:** the next hero photo loads while the current one shows instead of all five at once; the place
  thumbnails use the small `-m` copies and load right after the hero is painted; the city photos still load as
  the city story comes near. `logo.png`, `mark.png` and `mark-c.png` were recompressed without changing a pixel.
- **Smoother frames:** the route's flight path is worked out from its curve instead of about 750 slow browser
  measurements; the departure board no longer forces a full style update for every flipping tile; a `body:has()`
  rule that made the browser recheck the whole page after every text change is now a class on `<body>`
  (`sb-board-open`); the hero's frame loop sleeps while the hero is off screen; animations that loop forever pause
  while their section is off screen; two scroll handlers no longer re-read the scroll position after writing styles.

### University shortlist (28 December 2026)

Copied from the Ireland page's directory (irelandtutee.netlify.app/universities), in this site's colours.
- **University Explorer (`universities.html` / `universities.js`):** every card has a **Shortlist** button next
  to "Full breakdown" (shortlisted cards get a saffron border); the details panel has "Add to My Shortlist", and
  the comparison table a "Your shortlist" row; "Get advice on these options" also shortlists the universities
  being compared. A saffron tray at the bottom shows the count, "Added: <name>" for a moment, a clear button and
  **Book Free Consultation**, which goes to the main page's booking section. The compare bar moves up above it.
- **Main page (`index.html` / `index.js`):** a floating **"N shortlisted · Review & check
  in"** button leads to the booking section (it steps aside while that section is on screen), and "Your request"
  there lists the shortlisted universities as chips (× removes one everywhere, "+ Add universities" opens the
  explorer). The booking chat's WhatsApp brief adds a "Shortlisted universities: …" line.
- One list of names in the browser's localStorage (`tcShortlist`, up to 20), shared by both pages and kept in step
  across tabs; nothing is sent anywhere until the visitor sends the WhatsApp brief.

### Google Ads landing pages (30 December 2026)

Ad URLs: India / Chennai office `https://australiatutee.netlify.app/`, UAE / Dubai office
`https://australiatutee.netlify.app/?region=ae`. Main page only.
- **One office per page.** Every WhatsApp and phone link goes to the page version's office (Chennai
  +91 73583 64959, Dubai +971 50 208 8099, from `TCRG` at the top of `index.js`). The footer no longer lists the
  other office's number (the "See our UAE/India page" links stay). `?region=` now holds for the whole visit
  (sessionStorage `tc-region-q` in `assets/js/region-boot.js`), so the explorer and back keep the ad's version;
  the region links clear it.
- **Direct route:** beside the five-question chat, "What your free evaluation gives you" (course and university
  options for the profile, budget and intake; fees; Tutee Connect's services and charges) with **Message our
  Chennai/Dubai counsellor** (WhatsApp, prefilled "Hi Tutee Connect Dubai, I'm interested in studying in
  Australia. Could you help me compare courses and fees?") and "or answer 5 quick questions". The same message is
  used by the mobile bar, menu, contact sheet and Tutee AI links. A short evaluation line sits under the hero buttons.
- **Chat's last step:** "Open WhatsApp and send my Australia enquiry", "To: Tutee Connect Dubai/Chennai" and the
  number, a note that nothing reaches us until the student taps Send, and if WhatsApp doesn't open: **Copy my
  enquiry**, the office number and a call link. The answers stay on screen. The message carries
  "Destination: Australia" and "Office: …" (still no name or phone number), plus the shortlist and a
  "Ref: Google Ads · <campaign>" line when the visit came from an ad (utm_campaign; the gclid is never copied).
- **Hours:** `HOURS` near the end of `index.js` (10 AM–7 PM IST = 8:30 AM–5:30 PM Dubai, six days,
  `DAY_OFF` = 0 Sunday, to be confirmed). The chat header says "Counsellors online now" only inside those hours,
  otherwise "Counsellors back … at 10 AM IST / 8:30 AM Dubai time". Response promise: "within one working day".
- **Claims:** "99% Visa Approval Rate" (hero stats) and "99% visa success" (marquee) removed (no source); the hero
  says "your Subclass 500 visa application" instead of "visa approval". Replaced by "3 Intakes a Year" and
  "free profile evaluation".
- **Events (no tag installed yet):** `window.dataLayer` gets `au_chat_start`, `au_chat_complete`,
  `au_whatsapp_open`, `au_copy_brief`, `au_call_click`, each with `destination`, `office`, `page_region`,
  `placement`, and never a name, number or message text. None of them is a lead: opening WhatsApp does not mean
  the message was sent. Installing Google Ads / GA4 needs its tag ID and a CSP change in `netlify.toml`.

### UAE number and UAE bar (30 December 2026)

- UAE / Dubai number is now **+971 50 208 8099** (WhatsApp 971502088099) on the page and in the JSON-LD.
- India version of the main page: a bottom bar "In the UAE? **See our UAE page →**" with a × (remembered in
  localStorage `tc-rgbar-x`). Desktop: a pill at the bottom right. Phones: a strip on top of the bottom action bar,
  shown with it once the hero has scrolled away. The link uses the same switch as the footer/menu links (cookie
  tc_uae, reloads in the UAE version). Not shown on the UAE version or to visitors who chose the India page.
- UAE version of the main page: the same bottom bar with the Dubai office: "Dubai office" (desktop only),
  **WhatsApp +971 50 208 8099** (opens WhatsApp with the Dubai message) and a call button, plus × (localStorage
  `tc-rgbar-ae-x`). Same places as the India bar.

Don't run the old `_tooling` builders for Australia (`assemble.py australia`,
`build_unipage.py australia`): they would overwrite `index.html` and
`universities.html` with the previous design.

## Phones

Everything below 768px wide gets the phone layout (designed for an iPhone SE,
375×667, and up):

- bottom action bar (Tutee AI · Book a free call · WhatsApp)
- list menu
- sections sized to about one screen
- long lists as swipe rows (cities, services, the route, loan partners, stories, news)
- the pathway as a swipe carousel
- compact University Explorer cards

Phones turned sideways get a compact top bar.

## Things that behave differently outside claude.ai

The page was built and previewed as a Claude artifact. Two features use
artifact-only services and fall back automatically on the real site:

- **Tutee AI** answers from its built-in knowledge base (visas, costs, intakes,
  cities, universities, work, family, loans, contact). Inside claude.ai it can
  also hand harder questions to Claude; on the real site those go to the
  counsellor hand-off (WhatsApp / call back) instead.
- **"What's new down under"** (live news relay) reads from the artifact's
  database. On the real site it shows the official sources (Home Affairs,
  Study Australia, Department of Education) instead of live stories.

## Before launch

- Visa charges, the 485 charge, wages and the financial-capacity figure
  (A$29,710) change often. Re-check them on immi.homeaffairs.gov.au before
  each intake.
- Photos are from Wikimedia Commons under CC BY / CC BY-SA. The credit line
  shown with each photo is a licence requirement, so keep the credits.
- Rankings are the QS World University Rankings 2027 (published 18 June 2026).

## Google reviews ("What students say about Tutee Connect")

The reviews section shows real Google reviews of **Tutee Connect, Virugambakkam, Chennai** (Place ID `ChIJOxwotmdnUjoR06L5SokJzKc`). They are fetched at run time, one request per page view, so new reviews appear without a rebuild.

Shared files, identical in every country repository (France, Mauritius, Australia, Malaysia). Change one, then copy it to the others:

- `netlify/functions/reviews.mjs`: serves `GET /api/reviews`.
  - Calls Google Places API (New) Place Details server-side.
  - Checks the business name and address before anything is shown.
  - Returns the rating, the total review count and up to five reviews in Google's order (relevance).
  - Every response is `Cache-Control: no-store`, so nothing is stored. `?place=<Place ID>` picks the listing; only IDs in `PLACES` are served.
  - `GET /api/reviews?check=1` reports whether the key is set, never its value.
- `assets/js/tc-reviews.js` and `assets/css/tc-reviews.css`: the shared component.
  - It loads the data and draws the rating summary, the "Sorted by relevance" line and the "Read all reviews on Google Maps" link.
  - It draws the stars, dates, author photo and profile link, the review links and "Read more".
  - If the API is unavailable, it shows a plain Google Maps link instead.
  - The page's own script draws the cards in its own design.

The section is marked with `data-tc-reviews`, once per page. Its `data-place-id` attribute chooses the listing. For a branch page, add the branch's Place ID and expected name and address to `PLACES` in `reviews.mjs`, then set it on that page.

**Setup (Netlify):**

1. In Google Cloud, enable **Places API (New)** with billing on.
2. Create an API key restricted to Places API (New).
3. In Netlify, open **Site configuration → Environment variables** and add `GOOGLE_PLACES_API_KEY`. Alternatively, add it once at team level and share it with these sites.
4. Redeploy.

Never put the key in the repository or in browser code.

### UK-page features: /in and /uae, the form, Botim, new tabs (31 December 2026)

Modelled on uk.tuteeconnect.com/in and /uae. **The Australian scenes version was removed**: delete
`scenes.html` and `index_au.js` from the repository (`_redirects` already sends `/scenes.html` to the home page).

- **Two addresses, one page.** `/in` is the India version (Chennai office, also the rest of the world) and `/uae` the
  UAE version (Dubai office). Both serve `index.html` (`_redirects`); `netlify/edge-functions/region.js` marks the
  page `data-region="in"` or `"ae"` by the address, and on `/uae` sets the canonical link, og:url, title and
  descriptions for the UAE. The home page `/` sends visitors on with a 302: old `?region=` links first, then their own
  choice (cookie `tc_uae` / `tc_india`), then their country (UAE → `/uae`, everyone else → `/in`). `/india` and
  `/dubai` also work. Ads: use `https://<site>/in` and `https://<site>/uae` as final URLs.
  `assets/js/region-boot.js` reads the address too, so the page is right before the edge function's attribute
  arrives, and keeps it for the visit (the universities page links back to the same version).
  `scripts/netlify-build.sh` lists `/in`, `/uae` and `/universities.html` in sitemap.xml; the HTML has hreflang
  alternates (en-IN `/in`, en-AE `/uae`, x-default `/in`).
- **"See our UAE page" / "See our India page"** (footer, menus, the India page's bottom bar) open the other version in
  a new tab and remember the choice for the home page.
- **New tabs.** Every link to another page or site opens in a new tab (other Tutee Connect sites, tuteeconnect.com,
  WhatsApp, Google reviews, the universities page, the other version). Links to a part of this page stay in it, so
  the free-consultation links (`#book-call`) keep the visitor here; phone and email links too. The rule (end of
  `index.js`) is applied when the page has loaded and again at every click, so links added later follow it.
- **The consultation form** replaces the booking chat: full name, email, country code + phone (required), course,
  study level, start date, "How should our counsellor reach you?" (WhatsApp me / Direct Call, plus Botim on the UAE
  version) and "Where do you live?" (Indian states and the emirates, the page's own country first). Checks the name,
  email and phone (digits per country code) as you go. It posts JSON to `/api/enquiry`
  (`netlify/functions/enquiry.mjs`), which emails it to business@tuteeconnect.com through Resend and, if configured,
  stores it in Supabase. Sent with it: destination "Australia – free consultation", the office (Chennai/Dubai), page
  address, shortlist, utm source/medium/campaign and whether the visit came from a Google Ads click (never the click
  id). **Needs `RESEND_API_KEY`** in this Netlify site's environment variables (optionally `SUPABASE_URL`,
  `SUPABASE_SERVICE_ROLE_KEY`, `SITE_COUNTRY=Australia`; `MAIL_FROM` must be on a domain verified in Resend). The
  old forced 404 for `/api/enquiry` in netlify.toml is gone. After a confirmed send the form shows a thank-you with
  the promise that matches the answer (WhatsApp / Botim within one working day; a call "shortly" in office hours,
  otherwise when the office opens) and pushes `au_lead_submitted` to `dataLayer` (no personal details). Inside the
  Claude preview nothing is sent.
- **Botim (UAE version only):** floating Botim and WhatsApp buttons at the bottom right (phones: Botim only, above the
  action bar, as WhatsApp is in the bar), a Botim row in the footer's "Talk to us", a Botim button next to "Message our
  Dubai counsellor" and a Botim card in the booking contacts. Botim has no link that opens a chat with a number or
  carries a message, so (as on the UK page) a card copies a ready message and shows +971 50 208 8099; on phones it
  offers "Save contact" (`assets/tutee-connect-dubai.vcf`), and on Android "Open Botim" opens the app. The UAE bottom
  WhatsApp bar from 30 December is replaced by these buttons.
- **Favicons:** `assets/img/icons/` (ico, 32 and 192 px, apple-touch-icon). Chrome's tab hover preview (the page
  picture when you hover over a tab) is Chrome's own feature: it works for this site like any other, with the
  "Show images on tab hover preview cards" setting on (Settings → Appearance).
