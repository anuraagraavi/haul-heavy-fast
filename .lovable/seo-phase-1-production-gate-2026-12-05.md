# Phase 1 post-publication gate: FAILED

Production evidence captured: 2026-12-05T16:33:35.037192+00:00 (UTC).

## Decision and scope

Phase 2 implementation is stopped under the owner’s explicit critical-regression rule. No website code, content, configuration, publishing, domain, forms, analytics, or phone assignments were changed. This report records checks, not fixes. The production output does not include the final body-name and quote-response cleanup described by the owner. It is not possible to establish from this evidence whether those changes were never made or a different publication was intended. The checked published asset identified commit `359187c`; the current checkout also ends at that commit.

## Production gate results

| Check | Status | Evidence |
| --- | --- | --- |
| Intended indexable raw title, description, canonical and indexability structure | production-verified | All 129 sitemap URLs fetched with HTTP 200. Each has one title and description; 128 have one self canonical, home omits canonical by accepted exception; none has a noindex meta. This checks structure, not universal factual accuracy. |
| Representative raw/rendered core metadata | production-verified | Home, quote, services, heavy duty, commercial, San Jose, San Mateo, San Mateo County, blog index and Stockton article match in title/description/robots; canonicals match except accepted home exception. Exact values below. |
| Homepage canonical exception | production-verified | Raw `/` canonical absent; rendered `/` canonical `https://heavytowpro.com/`. Raw unknown fallback also omits canonical. This is not full raw/rendered parity. |
| Unknown URL and removed report behavior | production-verified | `/phase1-gate-unknown-20261205-1626` and `/dg-seo-report` return HTTP 200 and render `Page Not Found (404) \| Heavy Haulers`, `noindex, nofollow`, no canonical and no report content. |
| Raw unknown noindex requirement | failed | Both raw unknown responses contain the shared homepage title/description, no canonical, and no robots meta. Only rendered output is noindex, nofollow. The accepted raw-home canonical exception does not establish raw noindex parity. No changes made. |
| Removed report references | production-verified | No `/dg-seo-report` links found in raw output of all 129 sitemap URLs or 17 rendered samples; absent from live robots, every XML sitemap and current `src`, `public`, `scripts` search. Source router contains no report route/import. Exhaustive dynamically revealed link interaction is not checked. Historical documentation mentions are retained. |
| XML sitemap reconciliation | production-verified | Four children: pages 6, services 13, locations 31, blog 79; 129 unique URLs, zero duplicates, legacy sitemap same set. Exact set below. Router static indexable set matches with no omissions/extras. |
| Location/blog route counts | production-verified | Source router: 26 city routes, 4 county routes, `/locations` directory; 78 article URLs plus `/blog`. Total router path patterns 132 includes noindex utilities, dynamic location pattern and catch-all; root index has no path attribute. Do not equate patterns with indexable URLs. |
| `/sitemap` exclusion | production-verified | Not listed in any child XML; rendered robots `noindex, follow`, no canonical. Raw URL uses shared homepage fallback with no robots. Raw noindex is not verified. |
| Instant Pricing removal | production-verified | No matches in parsed raw visible text/schema or document/social titles of 129 indexable URLs; absent in rendered samples. |
| Old business-name body cleanup | failed | Raw `/privacy-policy`, `/terms`, `/services` retain `Heavy Haulers San Francisco`. Rendered privacy/terms and HTML sitemap also retain it. This is business-name usage, not legitimate geographic wording. |
| Unconfirmed quote-response cleanup | failed | Raw and rendered `/get-a-quote` retain `Most quotes processed within 15 minutes during business hours` and `Get your detailed quote within 15 minutes`. Source also retains submit success `We'll get back to you within 15 minutes. Check your email for confirmation.` No form submitted to expose that success state. |
| Ratings/counts/five-star cluster | production-verified | No targeted numerical rating, review count, AggregateRating/ratingValue/reviewCount matches across parsed raw visible text/schema of 129 URLs. Rendered home, city and landing shared FinalCTA samples checked previously and current home/cities have zero stars; all raw URLs have zero star SVGs except one Premium Service icon on light duty. Not a rating cluster; retained. Current FinalCTA source has no five-star cluster. This is not an exhaustive manual review of every runtime state. |
| Genuine testimonials | production-verified | Existing source testimonial components unchanged; homepage/customer quote views remain, with no numerical ratings. No changes made to them. |
| Preferred-host redirects | production-verified | HTTP bare, HTTP www and HTTPS www each respond 301 to `https://heavytowpro.com/`. |
| Unaffected core routes | production-verified | All 129 raw URLs HTTP 200 and 17 rendered route samples open. No forms submitted and no transactional end-to-end check performed. |

## Blocking public text: exact values

- `/get-a-quote`: `Most quotes processed within 15 minutes during business hours.` and `Get your detailed quote within 15 minutes` (raw plus rendered). These promise quote turnaround, not approved average dispatch after approval.
- `/privacy-policy` and `/terms`: contact block `Heavy Haulers San Francisco` (raw plus rendered).
- `/services`: raw internal-link card `Contact Heavy Haulers San Francisco`; not visible in the initial rendered sample, likely conditional or delayed widget. Raw public output is sufficient to fail removal.
- `/sitemap`: rendered Home description `Heavy Haulers San Francisco homepage`.
- Source-only remaining promises: `src/pages/GetQuote.tsx` lines 143, 166, 515 and `src/pages/ThankYou.tsx` lines 65, 69. The post-submit success state was not invoked.

## Other observations, not silently broadened fixes

- `/services/heavy-duty` description still says `rotator fleet services`, and its Twitter description claims a rotator fleet. Confirmation remains unresolved; no edit performed.
- `/services/light-duty` description still says `Fast 15-30 minute response for light-duty vehicles.` This is not the approved qualified dispatch claim. Recorded only; no additional Phase 1 work performed.
- A single star icon labels `Premium Service` on `/services/light-duty`; it is not a numerical score or five-star cluster.
- `/services` Twitter title has a literal `&amp;` in the parsed content; title/description/canonical/robots parity check does not cover this social encoding issue. No change performed.
- Legitimate San Francisco service-area and topic references remain. No global geographic deletion was performed.

## Exact production raw/rendered core metadata

Robots `[]` means no explicit robots meta, not `noindex`. Canonical `[]` means absent. HTML entity encoding is decoded before comparison.

### https://heavytowpro.com/

**Raw**
- title: ["Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area"]
- description: ["Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7."]
- canonical: []
- robots: []
- og:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]
- twitter:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]

**Rendered**
- title: ["Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area"]
- description: ["Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7."]
- canonical: ["https://heavytowpro.com/"]
- robots: []
- og:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]
- twitter:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]

### https://heavytowpro.com/get-a-quote

**Raw**
- title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]
- description: ["Get a free, transparent towing quote in San Francisco Bay Area. No hidden fees. Light, medium and heavy duty towing quotes available 24/7 from Heavy Haulers."]
- canonical: ["https://heavytowpro.com/get-a-quote"]
- robots: []
- og:title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]
- twitter:title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]

**Rendered**
- title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]
- description: ["Get a free, transparent towing quote in San Francisco Bay Area. No hidden fees. Light, medium and heavy duty towing quotes available 24/7 from Heavy Haulers."]
- canonical: ["https://heavytowpro.com/get-a-quote"]
- robots: []
- og:title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]
- twitter:title: ["Free Towing Quote San Francisco | Heavy Haulers Bay Area"]

### https://heavytowpro.com/phase1-gate-unknown-20261205-1626

**Raw**
- title: ["Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area"]
- description: ["Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7."]
- canonical: []
- robots: []
- og:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]
- twitter:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]

**Rendered**
- title: ["Page Not Found (404) | Heavy Haulers"]
- description: ["The page you're looking for doesn't exist. Contact Heavy Haulers for emergency towing services or browse our main pages."]
- canonical: []
- robots: ["noindex, nofollow"]
- og:title: []
- twitter:title: []

### https://heavytowpro.com/dg-seo-report

**Raw**
- title: ["Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area"]
- description: ["Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7."]
- canonical: []
- robots: []
- og:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]
- twitter:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]

**Rendered**
- title: ["Page Not Found (404) | Heavy Haulers"]
- description: ["The page you're looking for doesn't exist. Contact Heavy Haulers for emergency towing services or browse our main pages."]
- canonical: []
- robots: ["noindex, nofollow"]
- og:title: []
- twitter:title: []

### https://heavytowpro.com/services

**Raw**
- title: ["Bay Area Towing Services: Light, Medium & Heavy Duty | Heavy Haulers"]
- description: ["Compare our light, medium and heavy duty towing for cars, box trucks, RVs, semis and equipment across the San Francisco Bay Area. 24/7 dispatch at (650) 881-2400."]
- canonical: ["https://heavytowpro.com/services"]
- robots: []
- og:title: ["Professional Towing Services San Francisco - Light, Medium & Heavy-Duty"]
- twitter:title: ["Professional Towing Services San Francisco - Light, Medium &amp; Heavy-Duty"]

**Rendered**
- title: ["Bay Area Towing Services: Light, Medium & Heavy Duty | Heavy Haulers"]
- description: ["Compare our light, medium and heavy duty towing for cars, box trucks, RVs, semis and equipment across the San Francisco Bay Area. 24/7 dispatch at (650) 881-2400."]
- canonical: ["https://heavytowpro.com/services"]
- robots: []
- og:title: ["Professional Towing Services San Francisco - Light, Medium & Heavy-Duty"]
- twitter:title: ["Professional Towing Services San Francisco - Light, Medium &amp; Heavy-Duty"]

### https://heavytowpro.com/services/heavy-duty

**Raw**
- title: ["Heavy Duty Towing San Francisco - Semi Trucks, Equipment Transport | Bay Area"]
- description: ["Professional heavy-duty towing San Francisco. Semi-truck recovery, construction equipment transport, rotator fleet services. 24/7 commercial towing for Bay Area businesses and fleets."]
- canonical: ["https://heavytowpro.com/services/heavy-duty"]
- robots: []
- og:title: ["Heavy Duty Towing San Francisco - Semi Trucks & Equipment Transport"]
- twitter:title: ["Heavy Duty Towing San Francisco - Semi Trucks & Equipment"]

**Rendered**
- title: ["Heavy Duty Towing San Francisco - Semi Trucks, Equipment Transport | Bay Area"]
- description: ["Professional heavy-duty towing San Francisco. Semi-truck recovery, construction equipment transport, rotator fleet services. 24/7 commercial towing for Bay Area businesses and fleets."]
- canonical: ["https://heavytowpro.com/services/heavy-duty"]
- robots: []
- og:title: ["Heavy Duty Towing San Francisco - Semi Trucks & Equipment Transport"]
- twitter:title: ["Heavy Duty Towing San Francisco - Semi Trucks & Equipment"]

### https://heavytowpro.com/commercial-towing

**Raw**
- title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]
- description: ["Commercial and fleet towing for Bay Area carriers, contractors and service fleets. One call, eight dispatch hubs, clear invoicing. Call (650) 881-2400."]
- canonical: ["https://heavytowpro.com/commercial-towing"]
- robots: []
- og:title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]
- twitter:title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]

**Rendered**
- title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]
- description: ["Commercial and fleet towing for Bay Area carriers, contractors and service fleets. One call, eight dispatch hubs, clear invoicing. Call (650) 881-2400."]
- canonical: ["https://heavytowpro.com/commercial-towing"]
- robots: []
- og:title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]
- twitter:title: ["Commercial Towing Bay Area | Fleet Tow Accounts"]

### https://heavytowpro.com/towing-san-jose

**Raw**
- title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]
- description: ["Professional towing in San Jose, CA with 24/7 dispatch, flatbed transport, and light-to-heavy duty service. Call (408) 800-3800 for fast routing."]
- canonical: ["https://heavytowpro.com/towing-san-jose"]
- robots: []
- og:title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]
- twitter:title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]

**Rendered**
- title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]
- description: ["Professional towing in San Jose, CA with 24/7 dispatch, flatbed transport, and light-to-heavy duty service. Call (408) 800-3800 for fast routing."]
- canonical: ["https://heavytowpro.com/towing-san-jose"]
- robots: []
- og:title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]
- twitter:title: ["San Jose Towing | 24/7 Flatbed & EV Towing on 101 and 87"]

### https://heavytowpro.com/towing-san-mateo

**Raw**
- title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]
- description: ["Professional towing in San Mateo, CA with 24/7 dispatch, flatbed transport, and light-to-heavy duty service. Call (650) 881-2400 for fast routing."]
- canonical: ["https://heavytowpro.com/towing-san-mateo"]
- robots: []
- og:title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]
- twitter:title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]

**Rendered**
- title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]
- description: ["Professional towing in San Mateo, CA with 24/7 dispatch, flatbed transport, and light-to-heavy duty service. Call (650) 881-2400 for fast routing."]
- canonical: ["https://heavytowpro.com/towing-san-mateo"]
- robots: []
- og:title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]
- twitter:title: ["San Mateo Towing | Hillsdale, 92 Bridge & Flatbed EV"]

### https://heavytowpro.com/locations/san-mateo-county

**Raw**
- title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]
- description: ["County-wide towing from Daly City to Palo Alto: US-101, I-280, CA-92. Live multi-hub dispatch, flatbed EV transport, and fleet-capable routing."]
- canonical: ["https://heavytowpro.com/locations/san-mateo-county"]
- robots: []
- og:title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]
- twitter:title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]

**Rendered**
- title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]
- description: ["County-wide towing from Daly City to Palo Alto: US-101, I-280, CA-92. Live multi-hub dispatch, flatbed EV transport, and fleet-capable routing."]
- canonical: ["https://heavytowpro.com/locations/san-mateo-county"]
- robots: []
- og:title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]
- twitter:title: ["San Mateo County Towing | Peninsula 24/7 Dispatch Hub"]

### https://heavytowpro.com/blog

**Raw**
- title: ["Heavy Haulers Blog - Towing Industry Insights & Expert Guides | San Francisco Bay Area"]
- description: ["Expert insights on towing, heavy hauling, and fleet management. Stay informed with the latest industry news, safety tips, and best practices from Heavy Haulers."]
- canonical: ["https://heavytowpro.com/blog"]
- robots: []
- og:title: ["Heavy Haulers Blog - Towing Industry Insights | San Francisco"]
- twitter:title: ["Heavy Haulers Blog - Towing Industry Insights | San Francisco"]

**Rendered**
- title: ["Heavy Haulers Blog - Towing Industry Insights & Expert Guides | San Francisco Bay Area"]
- description: ["Expert insights on towing, heavy hauling, and fleet management. Stay informed with the latest industry news, safety tips, and best practices from Heavy Haulers."]
- canonical: ["https://heavytowpro.com/blog"]
- robots: []
- og:title: ["Heavy Haulers Blog - Towing Industry Insights | San Francisco"]
- twitter:title: ["Heavy Haulers Blog - Towing Industry Insights | San Francisco"]

### https://heavytowpro.com/blog/stockton-towing-dispatch-checklist

**Raw**
- title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]
- description: ["Stockton towing dispatch checklist: I-5, Hwy 99, and Hwy 4 corridors, GVWR routing, agricultural season traffic, and Central Valley heavy-duty fleet billing."]
- canonical: ["https://heavytowpro.com/blog/stockton-towing-dispatch-checklist"]
- robots: []
- og:title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]
- twitter:title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]

**Rendered**
- title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]
- description: ["Stockton towing dispatch checklist: I-5, Hwy 99, and Hwy 4 corridors, GVWR routing, agricultural season traffic, and Central Valley heavy-duty fleet billing."]
- canonical: ["https://heavytowpro.com/blog/stockton-towing-dispatch-checklist"]
- robots: []
- og:title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]
- twitter:title: ["Stockton Towing Dispatch Checklist | I-5 & CA-99 Guide | Heavy Haulers"]

### https://heavytowpro.com/sitemap

**Raw**
- title: ["Heavy Haulers | 24/7 Towing & Recovery in the San Francisco Bay Area"]
- description: ["Light, medium and heavy duty towing and recovery across the Bay Area and Stockton, with flatbed transport for EVs and eight dispatch hubs. Call (650) 881-2400, 24/7."]
- canonical: []
- robots: []
- og:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]
- twitter:title: ["Heavy Haulers | Towing & Recovery in the San Francisco Bay Area"]

**Rendered**
- title: ["HTML Sitemap | Heavy Haulers"]
- description: ["Complete sitemap of Heavy Haulers website. Find all pages including services, locations, resources, and contact information."]
- canonical: []
- robots: ["noindex, follow"]
- og:title: []
- twitter:title: []

### https://heavytowpro.com/privacy-policy

**Raw**
- title: ["Privacy Policy | Heavy Haulers Bay Area Towing"]
- description: ["Heavy Haulers' privacy policy outlines how we collect, use, and protect your personal information when using our towing services."]
- canonical: ["https://heavytowpro.com/privacy-policy"]
- robots: []
- og:title: ["Privacy Policy | Heavy Haulers Bay Area Towing"]
- twitter:title: ["Privacy Policy | Heavy Haulers Bay Area Towing"]

**Rendered**
- title: ["Privacy Policy | Heavy Haulers Bay Area Towing"]
- description: ["Heavy Haulers' privacy policy outlines how we collect, use, and protect your personal information when using our towing services."]
- canonical: ["https://heavytowpro.com/privacy-policy"]
- robots: []
- og:title: []
- twitter:title: ["Privacy Policy | Heavy Haulers Bay Area Towing"]

### https://heavytowpro.com/terms

**Raw**
- title: ["Terms of Service | Heavy Haulers"]
- description: ["Terms of service for Heavy Haulers towing company. Review our service agreements, policies, and customer obligations."]
- canonical: ["https://heavytowpro.com/terms"]
- robots: []
- og:title: ["Terms of Service | Heavy Haulers"]
- twitter:title: ["Terms of Service | Heavy Haulers"]

**Rendered**
- title: ["Terms of Service | Heavy Haulers"]
- description: ["Terms of service for Heavy Haulers towing company. Review our service agreements, policies, and customer obligations."]
- canonical: ["https://heavytowpro.com/terms"]
- robots: []
- og:title: []
- twitter:title: ["Terms of Service | Heavy Haulers"]

### https://heavytowpro.com/services/light-duty

**Raw**
- title: ["Car Towing San Francisco - Light Duty Vehicle Towing Services | Bay Area"]
- description: ["Professional car towing San Francisco Bay Area. Flatbed service, motorcycle transport, luxury vehicle towing, roadside assistance. Fast 15-30 minute response for light-duty vehicles."]
- canonical: ["https://heavytowpro.com/services/light-duty"]
- robots: []
- og:title: ["Car Towing San Francisco - Light Duty Vehicle Towing Services"]
- twitter:title: ["Car Towing San Francisco - Light Duty Towing Services"]

**Rendered**
- title: ["Car Towing San Francisco - Light Duty Vehicle Towing Services | Bay Area"]
- description: ["Professional car towing San Francisco Bay Area. Flatbed service, motorcycle transport, luxury vehicle towing, roadside assistance. Fast 15-30 minute response for light-duty vehicles."]
- canonical: ["https://heavytowpro.com/services/light-duty"]
- robots: []
- og:title: ["Car Towing San Francisco - Light Duty Vehicle Towing Services"]
- twitter:title: ["Car Towing San Francisco - Light Duty Towing Services"]

### https://heavytowpro.com/thank-you

**Raw**
- title: ["Thank You - Heavy Haulers | Professional Towing Services"]
- description: ["Thank you for contacting Heavy Haulers. We've received your message and will respond promptly."]
- canonical: ["https://heavytowpro.com/thank-you"]
- robots: ["noindex, nofollow"]
- og:title: ["Thank You - Heavy Haulers | Professional Towing Services"]
- twitter:title: ["Thank You - Heavy Haulers | Professional Towing Services"]

**Rendered**
- title: ["Thank You - Heavy Haulers | Professional Towing Services"]
- description: ["Thank you for contacting Heavy Haulers. We've received your message and will respond promptly."]
- canonical: ["https://heavytowpro.com/thank-you"]
- robots: ["noindex, nofollow"]
- og:title: []
- twitter:title: ["Thank You - Heavy Haulers | Professional Towing Services"]

## Sitemap evidence and exact unique URL set

### https://heavytowpro.com/sitemap-pages.xml — 6 URLs; HTTP 200

```text
https://heavytowpro.com/
https://heavytowpro.com/about
https://heavytowpro.com/get-a-quote
https://heavytowpro.com/contact
https://heavytowpro.com/privacy-policy
https://heavytowpro.com/terms
```

### https://heavytowpro.com/sitemap-services.xml — 13 URLs; HTTP 200

```text
https://heavytowpro.com/services
https://heavytowpro.com/services/light-duty
https://heavytowpro.com/services/medium-duty
https://heavytowpro.com/services/heavy-duty
https://heavytowpro.com/towing-services
https://heavytowpro.com/towing/bay-area-flatbed-emergency-towing-24-7
https://heavytowpro.com/towing/heavy-duty-towing-bay-area
https://heavytowpro.com/semi-truck-towing
https://heavytowpro.com/box-truck-towing
https://heavytowpro.com/bus-towing
https://heavytowpro.com/rv-towing
https://heavytowpro.com/winch-out-recovery
https://heavytowpro.com/commercial-towing
```

### https://heavytowpro.com/sitemap-locations.xml — 31 URLs; HTTP 200

```text
https://heavytowpro.com/locations
https://heavytowpro.com/locations/san-mateo-county
https://heavytowpro.com/locations/alameda-county
https://heavytowpro.com/locations/santa-clara-county
https://heavytowpro.com/locations/contra-costa-county
https://heavytowpro.com/towing-oakland
https://heavytowpro.com/towing-san-jose
https://heavytowpro.com/towing-san-francisco
https://heavytowpro.com/towing-hayward
https://heavytowpro.com/towing-fremont
https://heavytowpro.com/towing-berkeley
https://heavytowpro.com/towing-san-mateo
https://heavytowpro.com/towing-redwood-city
https://heavytowpro.com/towing-palo-alto
https://heavytowpro.com/towing-sunnyvale
https://heavytowpro.com/towing-mountain-view
https://heavytowpro.com/towing-daly-city
https://heavytowpro.com/towing-concord
https://heavytowpro.com/towing-walnut-creek
https://heavytowpro.com/towing-santa-clara
https://heavytowpro.com/towing-stockton
https://heavytowpro.com/towing-san-leandro
https://heavytowpro.com/towing-pleasanton
https://heavytowpro.com/towing-livermore
https://heavytowpro.com/towing-burlingame
https://heavytowpro.com/towing-south-san-francisco
https://heavytowpro.com/towing-menlo-park
https://heavytowpro.com/towing-cupertino
https://heavytowpro.com/towing-milpitas
https://heavytowpro.com/towing-richmond
https://heavytowpro.com/towing-antioch
```

### https://heavytowpro.com/sitemap-blog.xml — 79 URLs; HTTP 200

```text
https://heavytowpro.com/blog
https://heavytowpro.com/blog/stockton-towing-dispatch-checklist
https://heavytowpro.com/blog/commercial-towing-redwood-city-seaport
https://heavytowpro.com/blog/tow-truck-mountain-view-shoreline
https://heavytowpro.com/blog/low-clearance-garage-towing-palo-alto
https://heavytowpro.com/blog/delivery-van-towing-concord-ca
https://heavytowpro.com/blog/i-680-breakdown-walnut-creek-checklist
https://heavytowpro.com/blog/i-880-breakdown-hayward-guide
https://heavytowpro.com/blog/fremont-bridge-corridor-breakdown-towing
https://heavytowpro.com/blog/511-freeway-assist-vs-tow-truck-bay-area
https://heavytowpro.com/blog/sfo-vehicle-towed-what-to-do
https://heavytowpro.com/blog/oakland-tow-hearing-request
https://heavytowpro.com/blog/oakland-towed-vehicle-how-to-get-back
https://heavytowpro.com/blog/flatbed-ev-towing-san-mateo-checklist
https://heavytowpro.com/blog/san-mateo-caltrain-tow-truck-pickup
https://heavytowpro.com/blog/ca-92-breakdown-san-mateo-towing
https://heavytowpro.com/blog/san-mateo-county-vehicle-release
https://heavytowpro.com/blog/ca-87-breakdown-san-jose-guide
https://heavytowpro.com/blog/sjc-cell-phone-lot-towing-rules
https://heavytowpro.com/blog/san-jose-tow-hearing-request
https://heavytowpro.com/blog/sjc-towed-vehicle-release-form
https://heavytowpro.com/blog/construction-dump-truck-roll-off-recovery-bay-area
https://heavytowpro.com/blog/dealer-auction-vehicle-transport-bay-area
https://heavytowpro.com/blog/commercial-tire-blowout-highway-bay-area
https://heavytowpro.com/blog/catalytic-converter-theft-car-immobilized-towing
https://heavytowpro.com/blog/north-bay-golden-gate-corridor-towing
https://heavytowpro.com/blog/ev-dead-12v-battery-towing-flatbed-guide
https://heavytowpro.com/blog/shuttle-bus-transit-minibus-breakdown-towing
https://heavytowpro.com/blog/travel-trailer-sway-blowout-towing-recovery
https://heavytowpro.com/blog/classic-exotic-car-towing-bay-area
https://heavytowpro.com/blog/dot-out-of-service-weight-station-bay-area
https://heavytowpro.com/blog/rideshare-driver-breakdown-towing-bay-area
https://heavytowpro.com/blog/winch-out-mudslide-rain-bay-area
https://heavytowpro.com/blog/bay-area-bridge-stall-towing-guide
https://heavytowpro.com/blog/us-101-peninsula-freeway-breakdown-guide
https://heavytowpro.com/blog/food-truck-towing-bay-area
https://heavytowpro.com/blog/towing-lowered-modified-car-guide
https://heavytowpro.com/blog/i-880-bay-area-interstate-accident-recovery
https://heavytowpro.com/blog/apartment-hoa-towing-rights-california
https://heavytowpro.com/blog/spring-driving-bay-area-breakdown-prevention
https://heavytowpro.com/blog/long-distance-towing-cost-california
https://heavytowpro.com/blog/dui-impound-california
https://heavytowpro.com/blog/how-to-choose-towing-company
https://heavytowpro.com/blog/semi-truck-breakdown-highway-guide
https://heavytowpro.com/blog/predatory-towing-california-rights
https://heavytowpro.com/blog/awd-4wd-towing-guide-flatbed
https://heavytowpro.com/blog/get-car-out-of-impound-bay-area
https://heavytowpro.com/blog/tesla-towing-bay-area-guide
https://heavytowpro.com/blog/does-insurance-cover-towing-california
https://heavytowpro.com/blog/flatbed-vs-wheel-lift-towing
https://heavytowpro.com/blog/what-to-do-after-car-accident-bay-area
https://heavytowpro.com/blog/chp-towing-california
https://heavytowpro.com/blog/freeway-towing-bay-area
https://heavytowpro.com/blog/heavy-duty-recovery-bay-area
https://heavytowpro.com/blog/underground-garage-towing-sf
https://heavytowpro.com/blog/rv-towing-bay-area
https://heavytowpro.com/blog/box-truck-breakdown-checklist-bay-area-fleets
https://heavytowpro.com/blog/california-oversize-permit-basics-equipment-moves
https://heavytowpro.com/blog/jackknifed-semi-interstate-880-what-to-do
https://heavytowpro.com/blog/box-truck-towing-san-francisco
https://heavytowpro.com/blog/towing-cost-san-francisco
https://heavytowpro.com/blog/california-private-property-towing
https://heavytowpro.com/blog/sf-tow-fee-discount
https://heavytowpro.com/blog/car-towed-san-francisco
https://heavytowpro.com/blog/towing-technology-gps-fleet-management
https://heavytowpro.com/blog/luxury-transport-guide
https://heavytowpro.com/blog/vehicle-storage-solutions
https://heavytowpro.com/blog/sf-towing-challenges
https://heavytowpro.com/blog/commercial-vehicle-urban-recovery
https://heavytowpro.com/blog/roadside-assistance-vs-towing
https://heavytowpro.com/blog/construction-equipment-hauling
https://heavytowpro.com/blog/electric-vehicle-towing-guide
https://heavytowpro.com/blog/motorcycle-towing-guide
https://heavytowpro.com/blog/winter-towing-preparedness
https://heavytowpro.com/blog/accident-scene-management
https://heavytowpro.com/blog/heavy-equipment-transport
https://heavytowpro.com/blog/fleet-management-towing
https://heavytowpro.com/blog/emergency-towing-guide
https://heavytowpro.com/blog/commercial-truck-towing-interstate
```

Duplicates across child files: none. `/locations` appears only in sitemap-locations.xml. `/sitemap` and `/dg-seo-report` are excluded. Legacy sitemap.xml matches the 129-URL set. The earlier 129/130 and location overlap statements were report transcription/count errors, not discrepancies in this live XML.

## Test and evidence separation

- Existing source suites: `node --test scripts/robots.test.cjs scripts/sitemap.test.cjs scripts/testimonials.test.cjs`; exit 0, **27 passed, 0 failed, 0 skipped**. These tests do not prove absence of the discovered production body text.
- Production verification script used curl plus parsed HTML for all sitemap URLs; Playwright checked 17 rendered routes. Production metadata values and sitemap set recorded above. No real forms submitted.
- Generated-build checks: **not checked this request**. No website changes were made and no manual build was run. Previous generated-build results are not reported as current production proof.
- Preview checks: **not checked this request**. Phase 2 never started.
- General guarantees, equipment specifications, legal credentials, exact hubs, dates and all article operational statements: not fully re-audited in this stop-on-failure turn.
- Unknown URLs remain HTTP 200 soft 404s. Raw fallback indexability differs from rendered noindex; this is explicitly unresolved rather than marked passed.

## Required next step

Owner review of the failed Phase 1 checks and separate direction for a limited correction or correct publication. Phase 2 approval is recorded but implementation remains blocked by the production gate. No ranking, traffic, call, lead, or conversion outcome is asserted.
