# Heavy Haulers / Heavy Tow Pro website: SEO and implementation evidence pack
Check date: 5 December 2026 (UTC). Read only audit; no site code, content, settings or hosting were changed and nothing was published.
Environments: **Preview** = local dev server (Vite dev, client rendered, no prerender). **Production** = https://heavytowpro.com, published commit b09928d (published 2026-12-05 09:08 UTC, no unpublished changes at time of check).
Companion files: `seo-pages.csv` (one row per route, 132 rows; list/object fields are JSON encoded strings) and `seo-site-inventory.json` (same rows plus host checks, sitemaps, claims, duplicates).

Labels: Confirmed in source / Confirmed in preview / Confirmed on published site / Reported by project/hosting configuration but not independently verified / Inferred / Unknown / needs business confirmation / Not checked.

## Headline findings
1. **Raw production HTML carries fallback titles and descriptions on 55 of 131 routes** (Confirmed on published site; cause Confirmed in source: `scripts/prerender.cjs` `routeMeta()` lines ~36 to 60). Examples: raw `/about` title "About | Heavy Tow Pro" vs rendered "About Heavy Haulers - Professional Towing Company San Francisco | Bay Area"; blog raw titles are slug text like "Dot Out Of Service Weight Station Bay Area | Heavy Tow Pro Blog"; raw `/about` description is the homepage description. City fallback text adds "Fast dispatch, transparent pricing". Crawlers that do not run JavaScript see these. The Batch 1 report statement that prerender preserves rendered titles does not hold for these routes.
2. **Brand names are mixed**: "Heavy Haulers", "Heavy Haulers San Francisco", "Heavy Haulers Transport Co." (footer, header link title) and "Heavy Tow Pro" (raw prerender titles, blog authors, Contact page, city data, ThankYou message, image data). Relationship to "Heavy Haulers Transport Inc": Unknown / needs business confirmation.
3. **Host redirects now work in one hop** (Confirmed on published site): http and https www, and http non www, all 301 directly to https://heavytowpro.com/ path preserved; the lovable.app address also 301s to the custom domain.
4. **Unknown URLs return HTTP 200 with homepage HTML** (Confirmed on published site): `/sample-page/`, `/category/uncategorized/`, `/this-does-not-exist`, `/SERVICES` return 200 with the homepage title and H1 in raw HTML and no canonical; the browser then renders the Not Found page with `noindex, nofollow` (Confirmed in preview). Soft 404 pattern. A true 404 needs hosting side support (Unknown whether available).
5. **Unsupported claims remain**, including "#1 Semi Truck Towing", "75+ tons", "4.9 stars / 500 reviews" and "4.8" rating schema, "50,000+ tows", CTTA/ITRA certification, fleet contracts with SLA, "15 minute" response times. All Unknown / needs business confirmation (section 7).
6. Every indexable route has exactly one self referencing absolute canonical in the rendered DOM in both preview and production (Confirmed in preview and Confirmed on published site). `/sitemap` and `/dg-seo-report` have none and are noindex.

## 1. Project and build overview
- Framework: React 18 + Vite + React Router (BrowserRouter), single page app. Source: `package.json`, `src/App.tsx` (Confirmed in source).
- Rendering: client rendered app, plus a post build prerender step: `npm run build` = `audit-may-blog-words.cjs` → `generate-segmented-sitemaps.cjs` → `vite build` → `scripts/prerender.cjs` → `inject-hero-preload.cjs` (Confirmed in source). Production raw HTML shows prerendered body content (H1 present in raw HTML) (Confirmed on published site). Whether the hosting build runs exactly this script: Inferred from raw output matching prerender patterns.
- Metadata: per page `react-helmet-async` `<Helmet>` (title, description, canonical, og, JSON-LD). `src/main.tsx` removes static description/canonical/og tags lacking `data-rh`. `index.html` holds homepage title/description, twitter tags, author, keywords meta (Confirmed in source). Prerender writes its own fallback meta (`routeMeta()`) where it does not capture Helmet output (see finding 1).
- 404 handling: router `path="*"` → `NotFound` (noindex). `/locations/:slug` → `LocationsSlugRedirect`: client side `<Navigate replace>` to the city URL for known city slugs, otherwise NotFound (Confirmed in source). Server returns 200 for any path (Confirmed on published site). `/locations/oakland` therefore returns 200 then client redirects to `/towing-oakland` (Confirmed in preview; not a server redirect).
- Hosting/domains: heavytowpro.com and www.heavytowpro.com both connected, DNS A records ok (Reported by hosting configuration). Primary domain behavior: redirects observed as in section 5 (Confirmed on published site). `public/_redirects` was removed in Batch 1; no redirect file is honored by this hosting (Reported by project configuration, not independently verified).

## 5. Redirect and host behavior (Confirmed on published site, curl, 2026-12-05)
```text

http://heavytowpro.com/ => 1 hops, final https://heavytowpro.com/ 200 | first: 301 https://heavytowpro.com/
https://heavytowpro.com/ => 0 hops, final https://heavytowpro.com/ 200 | first: 200 
http://www.heavytowpro.com/ => 1 hops, final https://heavytowpro.com/ 200 | first: 301 https://heavytowpro.com/
https://www.heavytowpro.com/ => 1 hops, final https://heavytowpro.com/ 200 | first: 301 https://heavytowpro.com/
http://www.heavytowpro.com/towing-san-jose => 1 hops, final https://heavytowpro.com/towing-san-jose 200 | first: 301 https://heavytowpro.com/towing-san-jose
https://www.heavytowpro.com/towing-san-jose => 1 hops, final https://heavytowpro.com/towing-san-jose 200 | first: 301 https://heavytowpro.com/towing-san-jose
https://heavytowpro.com/towing-san-jose => 0 hops, final https://heavytowpro.com/towing-san-jose 200 | first: 200 
http://heavytowpro.com/blog/tesla-towing-bay-area-guide => 1 hops, final https://heavytowpro.com/blog/tesla-towing-bay-area-guide 200 | first: 301 https://heavytowpro.com/blog/tesla-towing-bay-area-guide
https://www.heavytowpro.com/blog/tesla-towing-bay-area-guide => 1 hops, final https://heavytowpro.com/blog/tesla-towing-bay-area-guide 200 | first: 301 https://heavytowpro.com/blog/tesla-towing-bay-area-guide
https://heavytowpro.com/blog/tesla-towing-bay-area-guide => 0 hops, final https://heavytowpro.com/blog/tesla-towing-bay-area-guide 200 | first: 200 
https://haul-heavy-fast.lovable.app/ => 1 hops, final https://heavytowpro.com/ 200 | first: 301 https://heavytowpro.com/

```
Image URL test: `/lovable-uploads/x.png` (nonexistent) returns 404, so missing static files return a real 404 (Confirmed on published site). Trailing slash `/services/` and `/services?utm_source=x` return 200 with canonical `https://heavytowpro.com/services` (Confirmed on published site). Uppercase `/SERVICES` returns 200 homepage shell, then Not Found in browser (soft 404).

## 3. Metadata, canonicals, duplicates

- Duplicate rendered titles: 0. Duplicate canonicals: 0 (Confirmed in preview).
- Duplicate description: /towing-services, /towing/bay-area-flatbed-emergency-towing-24-7 → ["Professional flatbed towing for cars, motorcycles, luxury vehicles & RVs across 5 Bay Area counties. 24/7 live dispatch. 4.9 stars. Call (650) 881-2400."]
- Duplicate h1: /towing-services, /towing/bay-area-flatbed-emergency-towing-24-7 → ["Bay Area Towing in 15 Minutes. Call Now."]
- Missing description: /dg-seo-report (noindex internal page).
- Titles over 65 characters: 90 routes (mostly blog posts, typical suffix "| Heavy Haulers San Francisco"). Descriptions over 160 characters: 35. See CSV for each value.
- Raw HTML vs rendered DOM title mismatch: 55 routes (includes test URLs). Raw canonical count was 1 on every real route checked and matched the rendered canonical; `/` raw HTML has no canonical by design (Batch 1).
- Homepage metadata leaking: raw HTML for unknown paths and `/sitemap` carries the homepage title and H1 (fallback file), but no canonical or og:url (Confirmed on published site).
- `index.html` still contains `meta name=keywords` and `author=Heavy Haulers San Francisco` (Confirmed in source).

## 4. Crawl and indexation
- `robots.txt` (200): Allow / for all agents, Disallow `/dg-seo-report` for Googlebot, Bingbot, AI agents and `*`. Twitterbot and facebookexternalhit groups have Allow / only, so they are not told to skip `/dg-seo-report` (Confirmed in source and on published site). Sitemap line: `https://heavytowpro.com/sitemap-index.xml`.
- Sitemaps: `sitemap-index.xml` → pages (6 URLs), services (13), locations (31), blog (79) = 129 URLs; lastmod present on 75 blog URLs only. Legacy `sitemap.xml` (129 URLs) also exists and is served but not referenced by robots (Confirmed in source; files load 200 on published site). No duplicates across children. Every sitemap URL matches a router route; routes not in sitemaps: `/dg-seo-report`, `/sitemap`, `/thank-you` (all noindex). Sitemap test suite: 35/35 tests pass.
- noindex in source: `NotFound`, `ThankYou` (noindex,nofollow), `Sitemap` (noindex,follow), `DGSEOReport`, `SuspensionScreen`. No X-Robots-Tag header on any production URL checked.
- Blog categories/tags: no category or tag archive routes exist; only `/blog` index (Confirmed in source).
- `/towing-services` and `/towing/bay-area-flatbed-emergency-towing-24-7` share description and H1 and both are indexable and in the sitemap (Confirmed in preview).

## 6. Content and information architecture

Route counts by type: home 1, service/core page 15, blog index 1, blog article 78, utility (noindex) 3, county page 4, legal 2, city page 26, paid landing page 2.
Orphans (no inbound link found in rendered pages, including nav/footer): /dg-seo-report, /thank-you. Inbound counts are in the CSV.

Sentences repeated on 3 or more city/county/service/landing pages (Confirmed in preview, exact match):
- (32 pages) "You are never left wondering.Expert Driver ArrivesExperienced, uniformed driver on the right rig for your vehicle." e.g. /locations/alameda-county, /locations/contra-costa-county, /locations/san-mateo-county, /locations/santa-clara-county, /towing-antioch
- (32 pages) "Just one call.1Call Our 24/7 DispatchOne call connects you to a live dispatcher — not a machine, not an app." e.g. /locations/alameda-county, /locations/contra-costa-county, /locations/san-mateo-county, /locations/santa-clara-county, /towing-antioch
- (26 pages) "We send heavy wreckers and rotators for semi trucks, box trucks, buses and motorhomes, and we can recover vehicles that left the pavement." e.g. /towing-antioch, /towing-berkeley, /towing-burlingame, /towing-concord, /towing-cupertino
- (9 pages) "We find the closest available rig and dispatch immediately.(650) 881-24002We Confirm & DispatchYou'll receive your ETA within 60 seconds." e.g. /locations/san-mateo-county, /towing-burlingame, /towing-menlo-park, /towing-mountain-view, /towing-palo-alto
- (9 pages) "Day or night.CALL NOW — (650) 881-2400Request a Quote Online✓No obligation — we quote before we load✓Live dispatcher — no voicemail, no hold✓Licensed, certified & fully insured✓Serving the Bay Area 24/7" e.g. /locations/san-mateo-county, /towing-burlingame, /towing-menlo-park, /towing-mountain-view, /towing-palo-alto
- (8 pages) "We find the closest available rig and dispatch immediately.(510) 800-38002We Confirm & DispatchYou'll receive your ETA within 60 seconds." e.g. /locations/alameda-county, /towing-berkeley, /towing-fremont, /towing-hayward, /towing-livermore
- (8 pages) "Day or night.CALL NOW — (510) 800-3800Request a Quote Online✓No obligation — we quote before we load✓Live dispatcher — no voicemail, no hold✓Licensed, certified & fully insured✓Serving the Bay Area 24/7" e.g. /locations/alameda-county, /towing-berkeley, /towing-fremont, /towing-hayward, /towing-livermore
- (6 pages) "We find the closest available rig and dispatch immediately.(408) 800-38002We Confirm & DispatchYou'll receive your ETA within 60 seconds." e.g. /locations/santa-clara-county, /towing-cupertino, /towing-milpitas, /towing-san-jose, /towing-santa-clara
- (6 pages) "Day or night.CALL NOW — (408) 800-3800Request a Quote Online✓No obligation — we quote before we load✓Live dispatcher — no voicemail, no hold✓Licensed, certified & fully insured✓Serving the Bay Area 24/7" e.g. /locations/santa-clara-county, /towing-cupertino, /towing-milpitas, /towing-san-jose, /towing-santa-clara
- (5 pages) "We find the closest available rig and dispatch immediately.(925) 888-24002We Confirm & DispatchYou'll receive your ETA within 60 seconds." e.g. /locations/contra-costa-county, /towing-antioch, /towing-concord, /towing-richmond, /towing-walnut-creek
- (5 pages) "Day or night.CALL NOW — (925) 888-2400Request a Quote Online✓No obligation — we quote before we load✓Live dispatcher — no voicemail, no hold✓Licensed, certified & fully insured✓Serving the Bay Area 24/7" e.g. /locations/contra-costa-county, /towing-antioch, /towing-concord, /towing-richmond, /towing-walnut-creek
- (3 pages) "We find the closest available rig and dispatch immediately.(415) 800-38002We Confirm & DispatchYou'll receive your ETA within 60 seconds." e.g. /towing-daly-city, /towing-san-francisco, /towing-south-san-francisco
- (3 pages) "Day or night.CALL NOW — (415) 800-3800Request a Quote Online✓No obligation — we quote before we load✓Live dispatcher — no voicemail, no hold✓Licensed, certified & fully insured✓Serving the Bay Area 24/7" e.g. /towing-daly-city, /towing-san-francisco, /towing-south-san-francisco

Word counts (main content excluding header/footer/nav, preview): see `word_count_main`. Homepage counted 131 words because most homepage sections sit outside `<main>`; treat homepage count as unreliable (Inferred).

## 7. Business claims register
No explicit owner approved source document exists in the project. Chat statements and project memory are not treated as approval. Every claim below: **Unknown / needs business confirmation** unless noted.

| Claim | Where (source) | Approved evidence | Classification |
|---|---|---|---|
| Brand "Heavy Haulers" / "Heavy Haulers San Francisco" | Titles site wide, Index.tsx, index.html author | none | needs confirmation |
| Brand "Heavy Haulers Transport Co." | Footer.tsx:125, Header.tsx:116 | none | needs confirmation |
| Brand "Heavy Tow Pro" | prerender.cjs routeMeta, Contact.tsx, ThankYou.tsx:48, blog authors, locations/cities/*.ts, landingImages.ts | none | internally inconsistent |
| Relationship to "Heavy Haulers Transport Inc" | not stated anywhere on site | none | needs confirmation |
| 24/7 (service vs dispatch wording varies: "24/7 towing", "24/7 live dispatch", "24/7 retrieval access") | 71 files, Index title, index.html | none | needs confirmation; wording inconsistent |
| "#1 Semi Truck Towing", "★ #1 Market" | HeavyLandingHero.tsx:62, CoverageMap.tsx:40 | none | unsupported |
| 75+ ton capacity, rotator fleet | LandingHeavyDuty.tsx (4), HeavyLandingHero.tsx (2), HeavyCapabilityBar.tsx, HeavyDuty.tsx:77, blog commercial-vehicle-urban-recovery (25 to 75 ton) | none | unsupported |
| 15 minute response / estimate | GetQuote.tsx, ThankYou.tsx:65, LandingLightMedium.tsx:28 schema, emergency-towing-guide.tsx:60, city data | none | needs confirmation; "response" vs "reply/estimate" inconsistent |
| 4.9 stars, 500 reviews (AggregateRating schema) | LandingLightMedium.tsx:72, LandingHeavyDuty.tsx:120, city/county data, locationSchema.ts | none | unsupported |
| 4.8 rating (schema) | Services.tsx:69 | none | internally inconsistent with 4.9 |
| "50,000+ tows", "hundreds of verified 5 star reviews" | WhyChooseUsLanding.tsx:8 | none | unsupported |
| CTTA and ITRA certified, licensed and insured | LandingLightMedium.tsx:35, WhyChooseUsLanding.tsx | none | unsupported |
| Fleet contracts, SLA, guaranteed response times, priority dispatch | LandingHeavyDuty.tsx:56, Services.tsx:32, Index.tsx:52 schema, fleet-management-towing.tsx:42, commercial-truck-towing-interstate.tsx:60, GuaranteeSection.tsx | none | unsupported |
| Eight dispatch hubs, Brisbane to Stockton | Index.tsx:155, commercialServices.ts:57, screenshotDispatchHubs.ts | none | needs confirmation |
| Transparent pricing / no hidden fees | GetQuote.tsx, About.tsx, Index.tsx, FAQ.tsx, sf-tow-fee-discount.tsx:253, prerender city fallback | none | needs confirmation |
| Vehicle classes: light, medium, heavy duty, flatbed, EV/Tesla, motorcycle, RV, bus, box truck, semi, equipment | Services.tsx, LightDuty.tsx, commercialServices.ts, Terms.tsx:47 | none | needs confirmation |
| Service area: 5 Bay Area counties plus Stockton; 30 city pages | locations data, descriptions | none | needs confirmation (which cities have a real hub vs served remotely) |
| Vehicle storage facilities, 24/7 retrieval | vehicle-storage-solutions.tsx:226 | none | needs confirmation |
| "You'll receive your ETA within 60 seconds" | city/county template process steps, 32 pages (CityTemplate/CountyTemplate) | none | unsupported |
| "Licensed, certified & fully insured", "Live dispatcher, no voicemail, no hold", "uniformed driver", "we quote before we load" | city/county template CTA block, 30+ pages | none | needs confirmation |
| "We send heavy wreckers and rotators ... recover vehicles that left the pavement" | 26 city pages (commercial section) | none | needs confirmation |

Phone numbers (Confirmed in source): primary (650) 881-2400 (104 occurrences, both formats). Regional numbers in source: 510-800-3800, 408-800-3800, 925-888-2400, 415-865-8200, 916-701-2200, (650) 821-7111; whether each is a real company line: needs confirmation. Rendered San Francisco area pages show (415) 800-3800 while source also contains 415-865-8200: internally inconsistent, needs confirmation. Other numbers such as (408) 277-4156, (510) 238-4484 appear inside blog content and appear to be public agency numbers (Inferred). tel: links found in rendered pages are listed per route in the CSV.

## 8. Conversion and functional inventory
- Forms (Confirmed in source): Quote form (`GetQuote.tsx`, `QuickQuoteForm.tsx`, City/County templates, landing pages) fields name, phone, email, pickup, drop off, vehicle type, service type, urgency, notes, attachments, hidden honeypot `website`; Contact form (`Contact.tsx`) name, email, phone, subject, message, honeypot; blog newsletter style form in `Blog.tsx`. HTML `required` validation on key fields. Submit path: backend function `send-email` (`src/lib/formSubmission.ts`); attachments via `upload-file` function. Recipients: three email addresses (redacted). Success: redirect to `/thank-you` (noindex). Delivery: **Not checked**; no submissions were made.
- Tracking (product names only): Google Ads gtag (deferred load on first interaction, with phone call conversion config) in `index.html`; Lovable visitor analytics enabled on hosting. Cookie consent banner: none found in source (Confirmed in source).

## 9. Media, accessibility, performance

- Rendered images missing alt attribute: 0; empty alt (decorative): 4 across all routes (Confirmed in preview). Per page lists in CSV `images` (src, alt, loading, naturalWidth).
- Source image files: 86 webp, 53 jpg/jpeg, 4 png. Largest: five WhatsApp JPEG originals in `public/lovable-uploads/` 0.65 to 1.9 MB, several `public/work-images/*.webp` 0.6 to 0.96 MB (Confirmed in source). Whether those originals are referenced by any page: Not checked individually.
- Viewport meta present (`index.html`). Mobile overflow at 360/390/414 px on /, /services, /towing-san-jose, /towing-san-mateo, /towing/heavy-duty-towing-bay-area, /get-a-quote, /contact, /locations after 2.5 s: preview none; production none. Short lived homepage animation overflow seen in Batch 1 was not measured here.
- Core Web Vitals, Lighthouse, PageSpeed: **Not checked** (not run). Latest build log: build OK.

## 10. Checks performed and limitations
- Source review: App.tsx routes (131 explicit paths plus `*` and `/locations/:slug`), prerender, sitemap scripts, robots, index.html, forms, claims (ripgrep).
- Preview: headless Chromium, every route plus 4 test URLs, 1280px desktop; mobile 360/390/414 on 8 core pages.
- Production: curl raw HTML and headers for every route plus variants; headless Chromium rendered DOM for every route; host redirect matrix.
- Tests: `node --test scripts/*.test.cjs` 35 pass, 0 fail.
- Not verified: form email delivery; server 404 capability; Search Console indexing state; accessibility keyboard/focus testing (not run); per page mobile content differences; homepage word count accuracy; whether regional phone numbers are live lines.
- Dynamic routes: only `/locations/:slug` (client redirect for known city slugs). All other routes are explicit.

### Owner questions
1. Is the public brand Heavy Haulers, Heavy Tow Pro, or both, and what is the legal entity (Transport Co. vs Transport Inc)?
2. Is service 24/7, or dispatch only 24/7?
3. Real response time or reply time commitments, if any.
4. Max towing/recovery capacity, rotators owned, fleet size.
5. Ratings and review counts with source; 50,000+ tows figure.
6. Certifications (CTTA, ITRA), license and insurance details.
7. Fleet contracts and SLA terms offered publicly.
8. Dispatch hub list and which regional phone numbers are active.
9. Is any "#1" ranking substantiated?

### Hosting actions for the owner
- True HTTP 404 for unknown URLs (not available as an app change in this setup; Unknown whether hosting offers it).
- No action needed for www/http redirects (working).
