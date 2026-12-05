# SEO Batch 1 verification report (2026-12-05)

Status legend: VERIFIED (checked in preview or tests), NEEDS PUBLISH, NEEDS HOSTING SETTING, NOT VERIFIABLE HERE.

## 1. Preferred URL
- Preferred: https://heavytowpro.com/ (all sitemap URLs and canonicals already used it).
- Found live: http://heavytowpro.com/ → 301 → https://heavytowpro.com/ (one hop). https://www.heavytowpro.com/ → 200 (no redirect, duplicate host).
- Change: none in code. NEEDS HOSTING SETTING: set heavytowpro.com as Primary in Project Settings → Domains. The platform picks the redirect status code; canonicals and sitemap declare the preferred host either way.
- Removed public/_redirects: Lovable hosting ignores it, so its rules never ran.

## 2. Canonicals
- Root cause traced: scripts/prerender.cjs writes the prerendered homepage to dist/index.html. Hosting serves that file for every unknown URL, so /sample-page/ etc. shipped the homepage canonical, title and H1 (confirmed with curl on the live site).
- Changes: prerendered "/" now ships without canonical/og:url (Helmet adds the homepage canonical at runtime); static duplicates of description, canonical and og tags are removed at runtime and in prerendered HTML; 23 pages moved from react-helmet to react-helmet-async; prerender keeps each page's own rendered title and description instead of overwriting with og:title or a slug guess (live /services showed "Services | Heavy Tow Pro"); prerender wait raised from 3s to 6s.
- VERIFIED in preview: core pages have exactly one self canonical on heavytowpro.com; Not Found and /sitemap have none. Source scan: no canonical uses www or lovable.app.
- NEEDS PUBLISH: published HTML check.

## 3. robots.txt
- Allows all public paths, assets and images. Only /dg-seo-report blocked: an internal agency SEO report page, not linked anywhere, already noindex. Kept.
- Sitemap line now points only at https://heavytowpro.com/sitemap-index.xml (previously listed sitemap.xml too, duplicating URLs). VERIFIED by tests.

## 4. XML sitemaps
- All files parse as valid XML. 129 URLs, all https://heavytowpro.com, all match real routes, no duplicates (test: scripts/sitemap.test.cjs).
- Removed /sitemap (human page, now noindex).
- Six commercial pages (/semi-truck-towing etc.) were in an unlisted catch-all file; now in sitemap-services.xml.
- lastmod: generator stamped the build date on every page and the index; removed. Kept only blog dates that match publish dates in the blog registry, and the 2026-06-24 dates from the recorded May rewrite.
- Index lists pages, services, locations, blog; test confirms children cover the main sitemap exactly.

## 5. Search Console oddities
- /sample-page/, /category/uncategorized/: not routes in this app (WordPress leftovers). App shows Not Found, noindex, no canonical (VERIFIED preview). Server still returns HTTP 200.
- LIMITATION: Lovable docs document no way to return a real 404 status for unknown routes on this stack. Options: ask Lovable whether a 404 status for unmatched routes is available, or move to the TanStack Start template (server rendering). Not redirected to the homepage.
- Image URL: unknown files under /lovable-uploads/ already return a real 404 (curl). The specific image URL from the export was not supplied, so not checked individually.
- /sitemap: noindex, follow, still reachable.

## 6. Status checks
- Live: core pages 200; sitemap.xml and sitemap-index.xml 200 application/xml. Every sitemap URL matches a route. Full live crawl of all 129 URLs: NEEDS PUBLISH re-check.

## 7. Metadata (old → new)
- / : "Heavy Haulers San Francisco - Professional Towing & Recovery Services | Bay Area 24/7" → "Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area". Description now: light, medium and heavy duty towing across the Bay Area and Stockton, EV flatbed, eight dispatch hubs, phone.
- /services: "Professional Towing Services San Francisco - Light, Medium & Heavy-Duty | Bay Area" → "Bay Area Towing Services: Light, Medium & Heavy Duty | Heavy Haulers".
- /locations: "Bay Area Towing Locations | County & City Coverage Index" → "Towing Locations by County & City | Heavy Haulers Bay Area".
- /towing-san-jose: "Towing San Jose CA | 24/7 101, 87 & EV Flatbed" → "San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87".
- /towing/heavy-duty-towing-bay-area: title unchanged; description dropped unconfirmed "75+ ton" and "SLA fleet contracts".
- San Mateo, Oakland, San Francisco: already unique and accurate, unchanged.
- Shell title/description in index.html now match the homepage.

## 8. Headings
- All core pages: one H1. Heavy duty page had two identical H2s ("Fleet & Heavy-Duty Quick Quote"); form heading now "Send Your Truck or Equipment Details". No visual change.
- Not changed (copy scope): heavy duty H1 claims "#1" and "75+ Ton"; needs business confirmation.

## 9. Mobile (360, 390, 414)
- Viewport tag present; tap to call links present on every core page; no lasting horizontal overflow. Homepage is wider for about one second during its opening animation, then settles; no sideways scroll after load. Not changed.

## Not claimed
- No ranking or traffic change is claimed. Search Console needs to recrawl after publish.

## Pre-publish checks (preview and live, before primary domain/publish)
- Brand: site identifies as "Heavy Haulers Transport Co." (footer); domain is heavytowpro.com. Awaiting client confirmation before changing the homepage title.
- 24/7, flatbed, EV, 101/87 claims: already present across existing site copy (71 files mention 24/7); not independently confirmed. Awaiting client confirmation.
- Quote form (/get-a-quote) at 360/390/414: empty submit blocked by browser validation; valid data submits; simulated success goes to thank you page; simulated failure shows "Submission Failed" with phone number; no horizontal overflow. Email sending was simulated, not sent. Success message promises a reply "within 15 minutes" (unconfirmed claim).
- Live image URLs: both return 200 with real image content types (webp, png). Fine to stay indexable as images.
- Live www: http://www → 301 → https://www, which returns 200 (duplicate). Primary domain not yet set.
- Live /sample-page/ returns 200. Missing page issue NOT fully fixed; hosting serves the app for unknown URLs.
