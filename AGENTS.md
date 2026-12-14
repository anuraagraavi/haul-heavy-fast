# Project architecture rules

- Gate temporary whole-site suspension at the top of `App` with one boolean so all original routes and features remain untouched and instantly restorable.- The site-wide job photo gallery mounts once in `AppShell` (`GlobalJobGallery`); page exclusions live in `isGalleryExcluded` in `src/data/galleryImages.ts`. Why: one place to control where it shows.
- Job photos are pre-optimized WebP in `src/assets/gallery/` (600px grid, 1600px viewer) generated from `public/lovable-uploads/` originals. Why: fast pages without build-time image transforms.

- Job gallery uses a uniform 4:3 crop grid (featured 2x2 first tile on "All"), not masonry. Why: mixed photo shapes left ragged dark gaps.
- Homepage renders the gallery inline above WhyChooseUs (`<GlobalJobGallery inline />`); AppShell copy skips "/". Why: client wanted it higher on home.
- Commercial service pages (/semi-truck-towing etc.) render from `src/data/commercialServices.ts` through one `CommercialServicePage`; fleet articles from `src/data/fleetArticles.ts`. Why: copy lives in one place and pages stay consistent.
- Visible copy uses natural punctuation and only states facts the business confirmed or an official source supports. Why: client writing standard and EEAT.
- Commercial service display order is set by `COMMERCIAL_SERVICE_ORDER` in `src/data/commercialServices.ts`; menus and footer follow it; extra page depth lives in `src/data/commercialServiceExtras.ts`. Why: one place to change order and content.
- Service page and gallery photos show no visible captions; each photo gets an alt text that describes what is actually in it. Why: client found the visible captions inaccurate.
- Helmet owns per page head tags; main.tsx strips static description/canonical/og tags without data-rh, and prerender drops static duplicates. Why: one description and one canonical per page.
- Prerendered dist/index.html ("/") carries no canonical or og:url. Why: hosting serves it as the fallback for unknown URLs, which must not claim to be the homepage.
- Sitemap lastmod only from real content dates (blog publish or rewrite dates); generators never stamp the build date. scripts/sitemap.test.cjs guards routes, host and noindex pages. Why: lastmod must mean a content change.
- Use react-helmet-async everywhere, never react-helmet. Why: mixing the two duplicates head tags.
- During prerender, main.tsx swaps requestAnimationFrame for setTimeout. Why: headless tabs throttle rAF and Helmet writes head tags in rAF, so pages shipped fallback titles.
- scripts/prerender.test.cjs (run after build) gates raw metadata, brand labels and held claims; .lovable/claim-register.md lists held claims. Why: unverified claims must not return silently.
- City pages: a rewritten city record carries `localGuide` (sourced local sections), `commercialIntro` and `responseNote`; the template then drops the old shared blocks, and `_shared.ts` applies only hub and phone to it. Sources for each fact go in `.lovable/research/`. Why: each city page must be mostly its own text with checkable facts.
- City pages show no neighborhood, freeway or landmark lists; coverage is prose in `neighborhoodIntro`. `scripts/content-uniqueness.test.cjs` (run after build) enforces this and the unique text share for every city in the sitemap. Why: place name lists read as keyword stuffing.

- County guidance uses county-specific `localGuide`, commercial and response copy in `counties.ts`; county templates omit legacy place lists and slogan bands. Why: county pages must help with cross-city pickups instead of duplicating city pages.
- Directory and county city grids use `CITIES_BY_GEOGRAPHIC_COUNTY`, separate from operational countySlug routing. Why: correct geography must not change approved phones or dispatch hubs.
