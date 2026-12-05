# Batch 2: Improve priority existing pages

## Status before editing (checked now)
- Batch 1 is published (5 Dec 2026, 09:08 UTC), no unpublished changes. Live San Jose page shows one self canonical.
- Both heavytowpro.com and www.heavytowpro.com are connected, but www is not redirecting: http://www → https://www (301), then https://www returns 200. heavytowpro.com still needs to be set as primary in Project Settings → Domains.
- Live unknown URLs (/sample-page/) still return 200; hosting limitation from Batch 1 stands.
- All Batch 2 work stays in preview until you publish.

## Brand
You confirmed on this project that Heavy Haulers is the public brand and the same company as Heavy Haulers Transport Inc (saved in memory), and the footer uses it. Titles keep "Heavy Haulers"; I will not switch to "Heavy Tow Pro" unless you say so. Each title and description is checked for accuracy.

## Page purpose map (no new URLs)
- `/` brand page: who Heavy Haulers is, confirmed service scope (light, medium, heavy duty, flatbed, EV, 24/7 dispatch), area, how to call or request a quote.
- `/services` organized service directory: groups by vehicle class and situation, short summary each, link to the detail page (light, medium, heavy duty, six commercial pages, heavy duty landing).
- `/towing-san-jose`, `/towing-san-mateo`, other city pages: what is handled in that city, from current site content and confirmed claims only.
- `/towing/heavy-duty-towing-bay-area`: confirmed heavy duty offering, process, coverage.
- `/locations`, `/locations/san-mateo-county`: service area information and links out, not city service copy.

## Changes
1. Homepage: tighten opening copy into a who/what/where/contact overview; remove generic "towing near me" style repetition shared with /services. Title/description reviewed, kept unless inaccurate.
2. /services: restructure intro into a clear service index with descriptive links; distinct title/description from homepage.
3. /towing-san-jose: rewrite opening and service sections around confirmed facts: vehicle types handled, flatbed and EV, 24/7 dispatch, how to request (call, quote form, what details to send). Remove repeated "San Jose towing" filler. Add natural links to heavy duty page and /services.
4. Heavy duty page and components: remove "#1" (hero), all "75+ tons" mentions (hero, capability bar, FAQ, service cards, schema description, and the same claim in /services/heavy-duty FAQ), "other companies refuse", plus any rotator fleet, contract or response time claims found during review. Replace with confirmed capabilities and a plain service process. New H1 without superlatives.
5. City pages (San Mateo, Oakland, San Francisco, Stockton, Redwood City, then remaining ones): remove repetitive boilerplate paragraphs, keep one useful local section each (real dispatch hub and phone from current data, nearby service pages). No added city name lists.
6. Locations pages: trim duplicated service copy, keep coverage info and links.
7. Internal links: contextual in body copy only (home → services, heavy duty, San Jose; services → each detail page; city → nearest county page and heavy duty). No footer changes.
8. Contact paths: verify phone numbers against the dispatch hub data and the primary 650-881-2400; no form, integration or analytics changes.

## Verification (preview)
- Each changed page: loads, one title, one description, one self canonical, one H1, no unsupported claims (grep for "#1", "75", "fastest", "minutes").
- Mobile at 360, 390, 414: no horizontal overflow, readable, tap to call links, quote form layout. Form delivery not claimed unless confirmed. Homepage animation overflow reported separately.
- Existing sitemap and robots tests rerun.
- Report saved to `.lovable/seo-batch-2-report.md` with old/new title, description, H1 per changed page, claims removed, open questions, preview vs live status.

## Questions for the business (left in the report, not filled in)
- Maximum towing and recovery capacity, and whether you operate rotators (how many, what size).
- Heavy duty coverage area and any confirmed ETA ranges.
- Any fleet contracts, certifications or insurance details you can state publicly.
- Which city pages correspond to a real dispatch hub vs served from a nearby hub.

## Technical details
- Files: `src/pages/Index.tsx`, `src/pages/Services.tsx`, `src/pages/LandingHeavyDuty.tsx`, `src/components/landing/HeavyLandingHero.tsx`, `HeavyCapabilityBar.tsx`, `src/pages/HeavyDuty.tsx` (FAQ claim), San Jose / San Mateo / other city page files, `src/pages/Locations.tsx`, San Mateo County page.
- Helmet only (react-helmet-async); no new routes; sitemap unchanged.
- After publish: recheck www redirect once primary is set, and live head tags on changed pages.
