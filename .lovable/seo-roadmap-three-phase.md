# Heavy Haulers SEO Roadmap: Three Phases with Quality Gates

## Executive summary
Status: Phase 1 implementation is in preview and has not been published. This file preserves the approved scope; implementation evidence and verification results are recorded separately in `.lovable/seo-phase-1-report.md`.

The owner approved Phase 1 implementation after the planning review. Phases 2 and 3 remain scoped summaries that get full task plans only after the prior gate passes and the owner approves. No ranking, traffic, call or lead outcome is promised.

On approval, this plan is also saved as `.lovable/seo-roadmap-three-phase.md` and a copy in the user's Files for download.

## Evidence snapshot
- Inventory: 5 Dec 2026 (`.lovable/seo-site-inventory.md`, `.csv`, `.json`).
- Recheck at planning time (5 Dec 2026, production, raw HTML via curl):
  - `/about` raw title "About | Heavy Tow Pro"; `/towing-services` raw title "Services Towing Services | Heavy Tow Pro". Prerender metadata defect still present.
  - `/sample-page/` returns 200 with the homepage title. Unknown route defect still present.
  - Source still contains "#1", "75+", "4.9", "50,000+" or "60 seconds" style strings in about 20 files (landing components, `LandingHeavyDuty.tsx`, `HeavyDuty.tsx`, location data files, `Testimonials.tsx`, `TrustBar.tsx`, `HeavyCapabilityBar.tsx`, `LandingFAQ.tsx`, others). Exact per claim list to be rebuilt in task 1.4.
- Not rechecked now: redirects, canonicals, sitemap counts (re verified in tasks 1.5 and 1.7 before any change).
- Search Console and Keyword Planner figures: as supplied by the owner; directional only; Keyword Planner geography unknown; query to URL mapping unknown without query by page data.

## Business facts
Confirmed by owner in this request:
- Public name Heavy Haulers; H&H Towing is the same business on signage.
- Towing available 24/7.
- Light, medium and heavy duty towing; heavy equipment transport supported by client photos.
- Area dispatch numbers currently shown are approved; (650) 881-2400 is central.
- Guarantees are offered (general; detailed terms not yet documented).
- "Under 15 minutes" means average dispatch time after quote approval, normal conditions, typical area. Not arrival time, not a guarantee.

Needs evidence or owner approval (hold or remove until supplied):
- Legal entity name (Heavy Haulers Transport Inc / Co., Heavy Tow Pro, Heavy Haulers San Francisco).
- Ratings, review counts (4.9 / 500, 4.8), "50,000+ tows".
- Exact capacity ("75+ tons"), fleet size, rotator specs.
- Certifications (CTTA, ITRA), insurance credentials.
- "#1" claims.
- Specific guarantee terms, fleet contract details, SLAs, priority dispatch and guaranteed response times (guarantees in general are confirmed as offered).
- "ETA within 60 seconds" on location pages.
- Physical dispatch hub locations and hub to city mapping.

## Phases and dependencies
```text
Phase 1 Technical + brand + claims ──gate 1──> Phase 2 Intent, content, links, images ──gate 2──> Phase 3 Diagnosis, conversion, performance, measurement
```
Phase 2 depends on correct raw metadata (1.2) and the claim register (1.4). Phase 3 diagnosis depends on the Phase 1 baseline (1.1) and publish dates.

## Quality loop (applies to every task)
1 Baseline, 2 Plan smallest change with rollback, 3 Implement approved scope only, 4 Tests and build, 5 Preview desktop and mobile, 6 Fact review of changed copy and schema, 7 Regression on unaffected routes, 8 Report (files, before/after, evidence level), 9 Owner gate before publish, 10 Post publish raw and rendered production check with deployment date. Any failure repeats the loop. Preview evidence is never labeled production.

## Phase 1 tasks (for approval)

### 1.1 Search Console baseline and change log
- Evidence: Oct to Nov 2026 position change; no change log exists.
- Change: create `.lovable/seo-change-log.md` with the supplied figures labeled as a dated, partial baseline (through 3 Dec 2026). Page, country and device totals are the reference; query export totals are incomplete and are not presented as the full search performance baseline. Record each publish date (Batch 1 published 5 Dec 2026 09:08 UTC).
- Non goals: no new analysis.
- Owner input: optional fresh 28 day and 3 month exports by page and query if the owner wants a cleaner baseline; otherwise use supplied figures.
- Pass: file exists with dated figures. Evidence: source.
- Effort: under 1 hour.

### 1.2 Raw HTML metadata matches each route
- Evidence: 55 of 131 routes serve fallback titles or the homepage description in raw HTML; rechecked on `/about` and `/towing-services`.
- Approach: trace in `scripts/prerender.cjs` why Helmet output is lost for these routes (likely timing before async page content or lazy routes finish, or pages lacking Helmet titles so slug fallback applies). Fix the root cause so prerender waits for each page's Helmet tags, and remove the slug derived fallback for routes that set their own head. Pages with no Helmet at all get listed, not silently titled.
- Tests: new `scripts/prerender.test.cjs` that builds, then for every sitemap route compares the raw title, description and canonical in `dist/<route>/index.html` to (a) the intended metadata the route declares in its Helmet or data file and (b) the rendered DOM for that route. A route fails when raw metadata is generic (site fallback), unintended (another page's values, such as the homepage description), missing, duplicated, or inconsistent with the rendered page. A title is not failed just because it resembles the URL slug. Rendered comparison covers every page type (home, service, commercial service, city, county, blog, landing).
- Pass: zero mismatches across all sitemap routes in build output; post publish curl on one route per page type matches.
- Risks: longer build; prerender timeouts. Rollback: revert the prerender script commit.
- Effort: 3 to 6 hours. Evidence: source, then production.

### 1.3 Brand usage standard
- Evidence: Heavy Haulers, Heavy Tow Pro, Heavy Haulers San Francisco, Heavy Haulers Transport Co. found.
- Scope: public facing titles, meta descriptions, Open Graph tags, structured data and visible brand labels (header, footer, brand mentions) only.
- Change: Heavy Haulers is the primary public brand; H&H Towing is its recognized alternate name (`alternateName` in Organization schema, plus a plain mention where the brand is introduced, such as the about page and footer). Replace "Heavy Tow Pro" and other variants where they appear as the public brand (the domain stays). Public legal suffixes ("Transport Co.", "Inc") are held, not replaced, until the owner supplies the legal name; no legal name is invented.
- Non goals: technical references, file names, historical data and internal notes are left alone; no copy rewrites beyond brand labels.
- Tests: check built raw HTML and rendered output (titles, meta, OG, JSON-LD, header and footer text) for non approved public brand labels; no blanket source code grep failure.
- Owner input: legal name (optional, held).
- Effort: 2 to 3 hours. Evidence: source, preview, production.

### 1.4 Claim register and removal or hold
- Change: build `.lovable/claim-register.md` listing every claim, file, route, status (confirmed, remove, hold). Then:
  - Remove or hold, unless evidence is supplied: rating/review schema, visible star counts, review totals, "50,000+", "75+ tons" and other exact capacity or fleet figures, "#1", certifications, "ETA within 60 seconds".
  - Guarantees: the owner confirms guarantees are offered. General guarantee wording may remain only if it implies no unconfirmed specific promise. Fleet accounts or fleet contracts are not mentioned unless supported by approved site facts or confirmed by the owner. Specific guarantee terms, fleet contract details, SLAs, priority dispatch and guaranteed response times stay on hold pending confirmation.
  - Rewrite dispatch time to the qualified wording: average dispatch under 15 minutes after quote approval in typical areas, remote areas may take longer.
  - Keep 24/7, services, approved phones.
- Replacement copy is minimal neutral wording, no new claims.
- Tests: `scripts/claims.test.cjs` scanning public output for the held patterns, for "arrive within 15" style wording, and for specific SLA or guaranteed response time wording; general guarantee wording with no specific promise is allowed; fleet account or contract wording is flagged for review; raw HTML scan after build.
- Owner input: evidence for any claim to keep (ratings with source, capacity, certifications, 60 second ETA) and the documented scope of guarantees and fleet contract terms.
- Risks: thinner trust sections and landing page stats bars; ad landing pages change (Google Ads tracking untouched). Rollback: revert commit.
- Effort: 4 to 8 hours. Evidence: source, preview, production.

### 1.5 Canonical, redirect, robots, sitemap consistency
- Re verify first: one hop www/http redirects, self canonicals, robots, sitemap index with four children and route list.
- Change only if a regression is found. Extend `scripts/sitemap.test.cjs` to cross check sitemap URLs against the router route list (located in `src/App.tsx`) and noindex pages.
- Pass: every sitemap URL is a real indexable route; every indexable route is in a sitemap or documented as excluded. Effort: 1 to 2 hours.

### 1.6 Unknown route 404
- Re test `/sample-page/`, `/category/uncategorized/`, random path. Check Lovable docs for host 404 or SSR support.
- Investigate the hosting provider's documented, supported options for a true HTTP 404 (for example a static 404 file, route rules, or an edge or proxy layer in front of the host). List each option as verified (with source) or unverified, with limitations. No framework migration is assumed to fix it. The client side noindex Not Found view is documented as the interim state. No homepage redirects. Ensure the Not Found view has noindex and no canonical (re verify).
- Owner decision required. Effort: 1 hour for the decision doc; migration is out of scope.

### 1.7 Remove `/dg-seo-report`
- Owner confirmed complete removal on 5 Dec 2026. Delete the page, route, robots exclusions and all active references, with no accessible report or placeholder route.
- Verify the removed URL renders Not Found and record the hosting HTTP status. Report any HTTP 200 soft 404 limitation separately from source and preview removal.
- Implementation and verification evidence: `.lovable/seo-phase-1-report.md`.

### 1.8 Legacy sitemap.xml
- Owner checks Search Console Sitemaps report for submitted files. If `sitemap.xml` is submitted, make it identical to the index (or keep it as the index); if not, remove or leave it and document. No change before that answer.

### Phase 1 exit gate
As written in the owner's brief: raw and rendered metadata agree with tests covering the defect; canonicals, robots, redirects, sitemaps consistent; high risk claims removed or held; unknown route decision documented; no valid route lost; tests pass; production verified after owner publishes.

Owner approved exception on 5 Dec 2026: the shared raw `dist/index.html` fallback intentionally omits the homepage canonical and `og:url` so unknown paths do not inherit them. Rendered `/` retains its self canonical; rendered unknown routes retain `noindex, nofollow` and no canonical. Raw and rendered parity therefore has this homepage raw fallback exception only. The accepted live sitemap reconciliation is 129 unique indexable URLs across four child sitemaps, zero duplicates, `/locations` only in the locations sitemap, and `/sitemap` excluded as `noindex, follow`. The earlier 129/130 wording was a count/transcription error, not a live XML mismatch.

## Phase 2 summary (detailed after gate 1)
Keyword to page map (or "mapping unknown" without query by page data); distinct roles for `/towing-services` vs flatbed landing page and `/towing-san-mateo` vs `/locations/san-mateo-county` with no merges without history review; heavy duty page improvements using client photos with factual alt text; reduce repeated city and county boilerplate; hub and number alignment only with owner hub data; internal links; blog accuracy review by topic; raw plus rendered verification on every changed page.

## Phase 3 summary (detailed after gate 2)
Decline diagnosis with filtered Search Console reports; low CTR analysis by ranking URL and SERP features, local pack separate from organic; Keyword Planner targeting check and intent clustering; Google Business Profile and listings alignment; safe form delivery test with dummy data to a test recipient; Lighthouse and CrUX baselines with measured fixes only; image optimization for LCP; keyboard and accessibility checks; mobile call and quote journeys at 360, 390, 414 px and the homepage animation overflow; recurring measurement protocol.

## Owner and hosting decisions
Legal name; separately verified values and sources for ratings and review counts; evidence for totals, capacity, certifications and contracts; 60 second ETA approval; hub to city mapping; 404 hosting option; legacy sitemap submission status; publishing approval after Phase 1; query by page export for Phase 2. Testimonial authenticity is confirmed, and `/dg-seo-report` removal is decided.

## Not in scope
New pages, large copy rewrites, phone number changes, analytics or form changes, domain or redirect changes without a regression, production form submissions, template migration, any ranking promise.

## Rollback
Each task is its own commit; revert the commit and republish. Claim removals are recorded in the claim register so approved claims can be restored with evidence.

## Verification report template
```text
Task:            Date:
Files changed:
Before / After:
Checks run (command, result):
Source:      pass/fail/notes
Preview:     pass/fail/notes (preview only)
Production:  pass/fail/not yet published
Claims review:
Regression routes checked:
Open items / owner input:
```
