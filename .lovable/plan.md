# Heavy Haulers SEO Roadmap: Three Phases with Quality Gates

## Executive summary
Planning only. No website code, content, settings, hosting or publish changes are made by this plan. Phase 1 is detailed for approval; Phases 2 and 3 are scoped summaries that get full task plans only after the prior gate passes and the owner approves. No ranking, traffic, call or lead outcome is promised.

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
- "Under 15 minutes" means average dispatch time after quote approval, normal conditions, typical area. Not arrival time, not a guarantee.

Needs evidence or owner approval (hold or remove until supplied):
- Legal entity name (Heavy Haulers Transport Inc / Co., Heavy Tow Pro, Heavy Haulers San Francisco).
- Ratings, review counts (4.9 / 500, 4.8), "50,000+ tows".
- Exact capacity ("75+ tons"), fleet size, rotator specs.
- Certifications (CTTA, ITRA), insurance credentials.
- "#1" claims.
- Fleet contracts, SLAs, guaranteed response times.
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
- Change: create `.lovable/seo-change-log.md` recording supplied baseline figures and each publish date (Batch 1 publish 5 Dec 2026 09:08 UTC already known).
- Non goals: no new analysis.
- Owner input: optional fresh 28 day and 3 month exports by page and query if the owner wants a cleaner baseline; otherwise use supplied figures.
- Pass: file exists with dated figures. Evidence: source.
- Effort: under 1 hour.

### 1.2 Raw HTML metadata matches each route
- Evidence: 55 of 131 routes serve fallback titles or the homepage description in raw HTML; rechecked on `/about` and `/towing-services`.
- Approach: trace in `scripts/prerender.cjs` why Helmet output is lost for these routes (likely timing before async page content or lazy routes finish, or pages lacking Helmet titles so slug fallback applies). Fix the root cause so prerender waits for each page's Helmet tags, and remove the slug derived fallback for routes that set their own head. Pages with no Helmet at all get listed, not silently titled.
- Tests: new `scripts/prerender.test.cjs` that builds, then for every sitemap route parses `dist/<route>/index.html` and asserts one title, one description, one canonical, title not slug derived, description not the homepage's unless route is `/`, and equality with values in the rendered DOM for a sample of each page type (home, service, commercial service, city, county, blog, landing).
- Pass: zero mismatches across all sitemap routes in build output; post publish curl on one route per page type matches.
- Risks: longer build; prerender timeouts. Rollback: revert the prerender script commit.
- Effort: 3 to 6 hours. Evidence: source, then production.

### 1.3 Brand usage standard
- Evidence: Heavy Haulers, Heavy Tow Pro, Heavy Haulers San Francisco, Heavy Haulers Transport Co. found.
- Change: titles, schema `name`, footer and visible copy use Heavy Haulers; add H&H Towing as `alternateName` in Organization schema and one plain mention (for example the about page and footer) only. Remove "Heavy Tow Pro" as a brand in titles (domain stays). Remove "Transport Co." and "Inc" legal wording until the owner supplies the legal name.
- Non goals: no copy rewrites beyond the name strings.
- Tests: grep test fails on "Heavy Tow Pro" in titles and on legal suffixes in source; raw HTML spot check.
- Owner input: legal name (optional, held).
- Effort: 2 to 3 hours. Evidence: source, preview, production.

### 1.4 Claim register and removal or hold
- Change: build `.lovable/claim-register.md` listing every claim, file, route, status (confirmed, remove, hold). Then:
  - Remove rating/review schema and visible star counts, "50,000+", "75+ tons", "#1", certifications, SLA and contract wording, "ETA within 60 seconds".
  - Rewrite dispatch time to the qualified wording: average dispatch under 15 minutes after quote approval in typical areas, remote areas may take longer.
  - Keep 24/7, services, approved phones.
- Replacement copy is minimal neutral wording, no new claims.
- Tests: `scripts/claims.test.cjs` scanning `src` for the banned patterns and for "arrive within 15", "guarantee" near dispatch; raw HTML scan after build.
- Owner input: evidence for any claim they want kept (ratings with source, capacity, certifications, 60 second ETA).
- Risks: thinner trust sections and landing page stats bars; ad landing pages change (Google Ads tracking untouched). Rollback: revert commit.
- Effort: 4 to 8 hours. Evidence: source, preview, production.

### 1.5 Canonical, redirect, robots, sitemap consistency
- Re verify first: one hop www/http redirects, self canonicals, robots, sitemap index with four children and route list.
- Change only if a regression is found. Extend `scripts/sitemap.test.cjs` to cross check sitemap URLs against the router route list (located in `src/App.tsx`) and noindex pages.
- Pass: every sitemap URL is a real indexable route; every indexable route is in a sitemap or documented as excluded. Effort: 1 to 2 hours.

### 1.6 Unknown route 404
- Re test `/sample-page/`, `/category/uncategorized/`, random path. Check Lovable docs for host 404 or SSR support.
- If unsupported: document options for the owner (stay with client side noindex Not Found page; migrate to the TanStack Start template which serves real 404s; or move hosting). No homepage redirects. Ensure the Not Found view has noindex and no canonical (already true; re verify).
- Owner decision required. Effort: 1 hour for the decision doc; migration is out of scope.

### 1.7 Protect `/dg-seo-report`
- Check what it renders. If it shows internal data, gate it behind sign in or remove the route from the public build after owner confirmation; keep robots block and noindex either way.
- Owner input: is it still needed and who views it. Effort: 1 to 3 hours.

### 1.8 Legacy sitemap.xml
- Owner checks Search Console Sitemaps report for submitted files. If `sitemap.xml` is submitted, make it identical to the index (or keep it as the index); if not, remove or leave it and document. No change before that answer.

### Phase 1 exit gate
As written in the owner's brief: raw and rendered metadata agree with tests covering the defect; canonicals, robots, redirects, sitemaps consistent; high risk claims removed or held; unknown route decision documented; no valid route lost; tests pass; production verified after owner publishes.

## Phase 2 summary (detailed after gate 1)
Keyword to page map (or "mapping unknown" without query by page data); distinct roles for `/towing-services` vs flatbed landing page and `/towing-san-mateo` vs `/locations/san-mateo-county` with no merges without history review; heavy duty page improvements using client photos with factual alt text; reduce repeated city and county boilerplate; hub and number alignment only with owner hub data; internal links; blog accuracy review by topic; raw plus rendered verification on every changed page.

## Phase 3 summary (detailed after gate 2)
Decline diagnosis with filtered Search Console reports; low CTR analysis by ranking URL and SERP features, local pack separate from organic; Keyword Planner targeting check and intent clustering; Google Business Profile and listings alignment; safe form delivery test with dummy data to a test recipient; Lighthouse and CrUX baselines with measured fixes only; image optimization for LCP; keyboard and accessibility checks; mobile call and quote journeys at 360, 390, 414 px and the homepage animation overflow; recurring measurement protocol.

## Owner and hosting decisions
Legal name; evidence for ratings, totals, capacity, certifications, contracts; 60 second ETA approval; hub to city mapping; 404 hosting option; `/dg-seo-report` purpose; legacy sitemap submission status; publishing approval after Phase 1; query by page export for Phase 2.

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
