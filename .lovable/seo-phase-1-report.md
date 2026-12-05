# Phase 1 report (preview; not published)

1.1 Baseline: `.lovable/seo-change-log.md` created. Source.
1.2 Raw metadata: cause found. Headless prerender tabs throttle requestAnimationFrame, and react-helmet-async writes head tags inside it, so many routes were captured before their own title landed (129 of 130 fell back on one run). Fix: `src/main.tsx` swaps rAF for setTimeout only during prerender. Also fixed descriptions cut at apostrophes (About was "Learn about Heavy Haulers"). New `scripts/prerender.test.cjs` checks every sitemap route's raw HTML: own title, one real description, unique values, one self canonical, no canonical on the root fallback. Local build: all pass. Rendered vs raw spot check in browser below.
1.3 Brand: "Heavy Tow Pro" replaced with Heavy Haulers in all public labels, schema (alternateName H&H Towing on city schema), blog authors, 404 page. Internal report untouched. Legal suffix held.
1.4 Claims: see `.lovable/claim-register.md`. Raw HTML gate in prerender.test.cjs for non blog pages passes.
1.5 Consistency: sitemap test now fails if any static page is missing from the sitemap without a documented exclusion. All 42 robots/sitemap/prerender tests pass. Broken links fixed: two homepage buttons pointed at /get-quote (no such page) now /get-a-quote; a blog link /medium-duty now /services/medium-duty.
1.6 Unknown routes: live /sample-page/, /category/uncategorized/ and a random path return 200 with the site title and no canonical; the page shows Not Found with noindex. Lovable docs (docs.lovable.dev/features/hosting) document SPA fallback to index.html and no setting for 404 files or route rules. Verified option: host outside Lovable with a server or proxy that knows the route list (docs.lovable.dev/tips-tricks/external-deployment-hosting). Unverified: an edge proxy in front of Lovable. Owner decision needed; interim state stays (no homepage redirect, no homepage canonical). Not fixed.
1.7 /dg-seo-report: shows blog planning data from the public blog list, no private data; noindex meta plus robots block kept. Owner to confirm whether it is still needed.
1.8 Legacy sitemap.xml: unchanged. Owner to check Search Console Sitemaps for which files are submitted.

Production: not verified; requires publish.
