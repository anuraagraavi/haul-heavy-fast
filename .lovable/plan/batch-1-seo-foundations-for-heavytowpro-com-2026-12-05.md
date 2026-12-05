# Batch 1: SEO foundations for heavytowpro.com

## What I confirmed before planning
- Both heavytowpro.com and www.heavytowpro.com are connected. http goes to https in one step (301). www returns 200 and does not redirect, so two hostnames serve the same site.
- robots.txt allows everything except /dg-seo-report and lists two sitemaps (sitemap.xml and sitemap-index.xml), both on heavytowpro.com. The sitemap has 130 URLs, all on the non www host.
- /sample-page/ and /category/uncategorized/ return 200 on the live site. The app has no such pages: hosting serves the app shell and the app shows its Not Found page, which is labelled noindex. These are soft 404s.
- The live HTML for /sample-page/ carries a canonical pointing at the homepage and the homepage title. index.html itself has no canonical, so this comes from the publish step (prerender) or a fallback. Must be traced in step 1 of the build.
- The site uses react-helmet-async at the root, but NotFound and Sitemap pages import the older react-helmet. About 55 source files set a canonical.
- public/_redirects exists, but Lovable hosting ignores that file, so its rules do nothing.

## Steps
1. Preferred host. Keep https://heavytowpro.com/. Set it as the primary domain in Project Settings → Domains so www redirects there in one hop (a hosting setting, not code). After you change it, verify http://www and https://www both reach https://heavytowpro.com/ in one hop and preferred URLs stay 200. Remove the unused _redirects file or leave it with a note; no code workaround.
2. Canonicals. Scan every route for one absolute self canonical on heavytowpro.com. Fix pages that are missing one, point elsewhere, use www or the lovable.app host, or output two. Trace the exact source first (prerender script, static HTML, Helmet order), checking published HTML for representative routes, then remove the homepage canonical that leaks into the static HTML of non home URLs. Switch the two react-helmet imports to react-helmet-async so tags dedupe correctly.
3. robots.txt. Identify what /dg-seo-report is and report why it is blocked; keep the block only if it is an internal page, otherwise ask before changing. Keep one sitemap line pointing at the index file if it is valid, otherwise sitemap.xml only. Confirm no asset folders are blocked.
4. Sitemaps. Validate XML for all six files. Check every URL against the router: remove ones that have no route, redirect, or duplicate another entry. Keep all real service, location and blog pages. Keep lastmod only where it is a real, reliable content date; omit unknown or build generated dates. Verify the index file references each child sitemap correctly. Add a small test that every sitemap URL matches a real route.
5. Search Console oddities. Not Found with noindex is not treated as a full fix while the server sends 200. Check Lovable docs and live responses for whether unknown routes can return a real 404 (for example via the prerender output or a hosting setting). If not possible, document the limitation and the hosting option needed (server side 404 for unmatched routes, or SSR). Never redirect them home. Not Found pages get no canonical at all. Check the image URL separately. /sitemap (human page) gets noindex, follow and stays reachable.
6. Status checks. Request every sitemap URL and key internal links on the published site and in preview; fix broken internal links only where the right destination is clear.
7. Metadata on the eight core pages (home, /services, /locations, four city pages, heavy duty ad page). Make titles and descriptions unique and matched to visible content, no unsupported claims, no keyword stuffing, natural punctuation (the no hyphen rule does not apply to titles and descriptions). Old and new values listed in the report.
8. Headings on the same pages: one H1, logical order, no visual change.
9. Mobile checks at 360, 390 and 414 widths: viewport tag, no sideways scroll, tap to call links, quote form opens. Fix only what reproduces.
10. After publishing, check canonical, title, description and H1 on the published site, not just preview. Write the verification report to .lovable/seo-batch-1-report.md and summarise it in chat, separating verified fixes from items waiting on a hosting change, a publish or Search Console reprocessing, and including what could not be verified (live changes need a publish; Search Console reprocessing is outside our control).

## Technical details
- Files likely touched: src/pages/NotFound.tsx, src/pages/Sitemap.tsx, core page components and their SEO head blocks, scripts/prerender.cjs or sitemap generators if they inject the canonical, public/robots.txt, public/sitemap*.xml, a new test under scripts/.
- Verification: Playwright reads document head per route (canonical count and href, title, description, H1 count); curl for live status and redirects; XML parse of each sitemap.
- No new pages, no large copy rewrites, analytics and forms untouched.
