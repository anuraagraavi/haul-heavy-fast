# SEO change log and partial baseline

## Baseline (dated, partial)
Search Console figures were supplied by the owner through 3 Dec 2026. Page, country and device totals are the reference. The query export is incomplete compared with those totals and is not the full baseline. Query to page mapping is unknown without query by page data. Keyword Planner geography is unknown; volumes are directional only.

## Publish and change dates
- 5 Dec 2026 09:08 UTC: Batch 1 published (canonicals, sitemap, robots, core metadata).
- 2026-12-05: Phase 1 committed in preview, not yet published (raw metadata fix, brand labels, claim removals, quote link fix). Record the publish time here when published.
- 2026-12-05: Owner confirmed the displayed testimonials are genuine. Kept testimonial names and quotes, removed all visible ratings and review counts, deleted unused rating data, and removed a fleet contract testimonial whose terms remain unconfirmed. Deleted `/dg-seo-report`, its route and active references. Preview only, not published.
- 2026-12-05: Approved final polish in preview only: shortened the Not Found title to the approved brand, removed Instant Pricing from the quote document and social titles, and removed the decorative five star cluster from Final CTA. Documented the owner accepted homepage raw canonical exception and corrected the sitemap count explanation. Not published; Phase 2 not started.

## 2026-12-05 Phase 1 close-out (preview)
- "Heavy Haulers San Francisco" business name changed to "Heavy Haulers" in Terms, Privacy, HTML sitemap, blog widget and the services contact card.
- Quote turnaround promises removed: GetQuote toast ("We'll get back to you within 15 minutes"), quote info line ("Most quotes processed within 15 minutes during business hours"), form note ("Get your detailed quote within 15 minutes"); ThankYou message and "Average response time: 15 minutes" step. Replaced with wording that makes no time promise.
- prerender.test.cjs now holds 15 minute quote turnaround, the brand variant and Instant Pricing.
- Not changed, awaiting owner: "rotator fleet" (heavy duty), "15 to 30 minute response" (light duty).

## 14 Dec 2026: City pages batch 1 (preview only)
- New city layout for all 26 cities: place name lists and slogan stats removed, coverage shown as prose, photo alt text describes the photo only.
- Seven hub cities rewritten with sourced local sections, per city service and commercial copy, local FAQs and the owner's response time wording: San Jose, San Mateo, Redwood City, Hayward, San Leandro, Concord, Stockton. Testimonials, phone numbers, hub routing, forms and tracking unchanged.
- Unique share of visible text on rewritten pages: 60% to 66% (other cities 30% to 51% until rewritten).
- Sources: .lovable/research/city-pages-batch-1.md. Test: scripts/content-uniqueness.test.cjs. Fresh build, 38 tests passed.

## 14 Dec 2026: City pages batch 2 (preview only)
- Remaining 19 cities rewritten in the same way: San Francisco, Daly City, South San Francisco, Burlingame, Menlo Park, Palo Alto, Mountain View, Sunnyvale, Santa Clara, Cupertino, Milpitas, Oakland, Berkeley, Fremont, Pleasanton, Livermore, Walnut Creek, Richmond, Antioch. Testimonials, photos, phone numbers, hub routing, related links, forms and tracking unchanged.
- Far cities (Livermore, Richmond, Berkeley, Pleasanton, Antioch) state plainly that about 15 minutes applies when a truck is already nearby and that the drive from the yard is longer.
- Unique share of visible text now 59% to 68% on all 26 city pages; the distinctness test covers every city.
- Quality check of batch 1: source links re-requested, Highway 85 wording rechecked, no held claims found. Notes in .lovable/research/city-pages-batch-2.md.
- Fresh build, 38 tests passed. Preview checked at 1280 and 390 px on Livermore, San Francisco and Milpitas.
