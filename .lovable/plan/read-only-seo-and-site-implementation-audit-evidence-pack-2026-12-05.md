# Read only SEO and site implementation audit (evidence pack)

No website code, content, settings, domains, robots, sitemap, analytics or forms are changed, and nothing is published. The only new files are the three reports.

## Deliverables
- `.lovable/seo-site-inventory.md`: the readable report, sections 1 to 10 as requested.
- `.lovable/seo-pages.csv`: one row per route. Columns stay the same on every row. Fields with several values are JSON encoded arrays, and the report explains the format.
- `.lovable/seo-site-inventory.json`: `{meta, project, routes[], sitemaps, robots, hostChecks[], claims[], conversion, media, limitations}`.
- Copies go in `/mnt/documents/` so you can download them from Files. The `.lovable/` folder is private metadata and does not offer downloads.

## Output
The three reports contain the actual findings, not just the method. Each finding is marked as coming from source, preview or production, and anything that could not be verified is marked unknown.

## Evidence labels
Every finding carries one of the seven labels you specified, plus its source (file and component, preview, production URL, hosting tool, or unavailable), the check date (5 Dec 2026) and the environment.

## Method
1. **Source pass**
   - Map the route table in `src/App.tsx`, including dynamic `:slug` routes and their data files.
   - Read the Helmet usage in each page, `src/main.tsx` head cleanup, `scripts/prerender.cjs`, the sitemap generators, `public/robots.txt`, `public/sitemap*.xml`, `index.html`, `vite.config`, and any redirect files.
   - Collect form components and edge functions (names of integrations only, values redacted) and tracking scripts (product names only).
2. **Preview render pass** (headless browser on the local preview)
   - For every route, capture rendered title, description, canonical count and value, robots meta, OG and Twitter tags, JSON-LD types, H1 count and text, the heading outline, main content word count (excluding header and footer), images with alt text, internal links with their text, tel links, CTAs and forms.
   - Check for horizontal overflow at widths of 360, 390 and 414 on core pages.
   - Test unknown routes.
3. **Production pass** (curl plus a headless browser against heavytowpro.com)
   - Capture raw HTML status and head, and rendered DOM head and H1, for every sitemap URL and route.
   - Record the status, Location header, hop count and final URL for the four host variants, plus a city page and a blog page on both hosts.
   - Test trailing slash, uppercase and query variants, `/sample-page/`, `/category/uncategorized/`, `/sitemap`, and an image URL.
   - Read X-Robots-Tag headers.
4. **Hosting tools**
   - Read publish status and domain status. Primary domain and redirect settings are reported as hosting configuration, not independently verified, except where curl shows the actual behavior.
5. **Cross analysis**
   - Find duplicate and missing metadata and canonicals.
   - Compare source, preview, raw HTML and production DOM.
   - Compare sitemap, routes, robots and status codes for consistency.
   - Find orphan routes, using the inbound link graph built from rendered links.
   - Find near duplicate passages across city, county and service pages, using sentence overlap matching and quoting the shared passages.
6. **Claim register**
   - Search all visible copy, data files and schema for brand names, phones, hubs, 24/7, cities, vehicle classes, capacity and rotators, ETAs, superlatives, certifications, contracts and reviews.
   - Record each claim's location.
   - Brand relationship (Heavy Tow Pro vs Heavy Haulers / Heavy Haulers Transport Inc), 24/7 dispatch, flatbed, EV and any "15 minute reply" claim are all marked "needs business confirmation". Neither chat history nor project memory counts as owner approval. A claim is marked supported only if an explicit owner approved source is found in the project.
   - Inconsistencies are flagged, such as 24/7 service versus 24/7 dispatch, and differing phone numbers.
7. **Conversion**
   - Record form fields, validation, the submit target (edge function name) and the success and error UI from source.
   - No submissions are made, because the forms send real email. Delivery is marked unverified.
8. **Media and performance**
   - Record image format, size and dimensions from the build output, lazy loading attributes, and build warnings from the log.
   - Run the existing sitemap and robots tests.
   - No Lighthouse run unless one is available; Core Web Vitals are stated as not measured.
9. **Limitations**
   - Server side 404 support, query by page data, form delivery, owner questions, and hosting actions.

## Technical details
- The scripts live in `/tmp/audit/` (Python, Playwright, requests) and write only the report files.
- Production crawling is kept light: about 130 URLs, run in sequence.
- Sensitive values (Supabase keys, ad IDs, emails) are redacted.
