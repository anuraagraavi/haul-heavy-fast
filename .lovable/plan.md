# Batch 1: SEO foundations for heavytowpro.com

## What I confirmed before planning
- Both heavytowpro.com and www.heavytowpro.com are connected. http goes to https in one step (301). www returns 200 and does not redirect, so two hostnames serve the same site.
- robots.txt allows everything except /dg-seo-report and lists two sitemaps (sitemap.xml and sitemap-index.xml), both on heavytowpro.com. The sitemap has 130 URLs, all on the non www host.
- /sample-page/ and /category/uncategorized/ return 200 on the live site. The app has no such pages: hosting serves the app shell and the app shows its Not Found page, which is labelled noindex. These are soft 404s.
- The live HTML for /sample-page/ carries a canonical pointing at the homepage and the homepage title. index.html itself has no canonical, so this comes from the publish step (prerender) or a fallback. Must be traced in step 1 of the build.
- The site uses react-helmet-async at the root, but NotFound and Sitemap pages import the older react-helmet. About 55 source files set a canonical.
- public/_redirects exists, but Lovable hosting ignores that file, so its rules do nothing.

## Steps
1. Preferred host. Keep https://heavytowpro.com/. Set it as the primary domain in Project Settings → Domains so www redirects there in one hop (a hosting setting, not code). I will tell you exactly which setting to flip and verify with curl afterwards. Remove the unused _redirects file or leave it with a note; no code workaround.
2. Canonicals. Scan every route for one absolute self canonical on heavytowpro.com. Fix pages that are missing one, point elsewhere, use www or the lovable.app host, or output two. Trace and remove the homepage canonical that leaks into the static HTML of non home URLs. Switch the two react-helmet imports to react-helmet-async so tags dedupe correctly.
3. robots.txt. Keep current rules. Keep one sitemap line pointing at the index file if it is valid, otherwise sitemap.xml only. Confirm no asset folders are blocked.
4. Sitemaps. Validate XML for all six files. Check every URL against the router: remove ones that have no route, redirect, or duplicate another entry. Keep all real service, location and blog pages. Apply the lastmod policy: drop values generated from build time, keep ones whose source is unknown. Add a small test that every sitemap URL matches a real route.
5. Search Console oddities. /sample-page/, /category/uncategorized/ and the image URL: confirm they show Not Found with noindex and no homepage canonical. Hosting cannot send a real 404 status for app routes; I will report that limitation rather than redirect them home. /sitemap (the human page) gets noindex, follow and stays reachable.
6. Status checks. Request every sitemap URL and key internal links on the published site and in preview; fix broken internal links only where the right destination is clear.
7. Metadata on the eight core pages (home, /services, /locations, four city pages, heavy duty ad page). Make titles and descriptions unique and matched to visible content, no new claims, no hyphens in new copy. Old and new values listed in the report.
8. Headings on the same pages: one H1, logical order, no visual change.
9. Mobile checks at 360, 390 and 414 widths: viewport tag, no sideways scroll, tap to call links, quote form opens. Fix only what reproduces.
10. Write the verification report to .lovable/seo-batch-1-report.md and summarise it in chat, including what could not be verified (live changes need a publish; Search Console reprocessing is outside our control).

## Technical details
- Files likely touched: src/pages/NotFound.tsx, src/pages/Sitemap.tsx, core page components and their SEO head blocks, scripts/prerender.cjs or sitemap generators if they inject the canonical, public/robots.txt, public/sitemap*.xml, a new test under scripts/.
- Verification: Playwright reads document head per route (canonical count and href, title, description, H1 count); curl for live status and redirects; XML parse of each sitemap.
- No new pages, no large copy rewrites, analytics and forms untouched.
