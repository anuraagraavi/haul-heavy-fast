# Proceed to Phase 2 (preview only)

The live Phase 1 gate failed on 5 Dec 2026 because the last cleanup was never built into the site. Phase 2 starts only after that cleanup is done in preview, published by you and checked live.

## Step A: Close Phase 1 (preview)
1. Replace the "Heavy Haulers San Francisco" business name with "Heavy Haulers" on `/privacy-policy`, `/terms`, the `/services` contact card and the `/sitemap` home entry. Place names used as geography stay.
2. Remove the unconfirmed 15 minute quote promises:
   - `/get-a-quote`: "Most quotes processed within 15 minutes during business hours" and "Get your detailed quote within 15 minutes".
   - Message after a quote is sent, and the thank you page: "We'll get back to you within 15 minutes".
   - Replacement wording makes no time promise, for example "We will contact you shortly to confirm your quote." The only time claim used is the approved one: average dispatch under 15 minutes after quote approval, under normal conditions in the typical service area.
3. Raw noindex on unknown URLs: the host serves one shared fallback file, so it cannot carry noindex without also deindexing the homepage. I will add this to the accepted homepage exception as a limitation for you to review, not as a fix.
4. Held for your confirmation, not edited: "rotator fleet" (heavy duty page) and "15 to 30 minute response" (light duty page). I can remove them in this step if you prefer.
5. Fresh build plus all tests, then a 390px preview check. Then you publish, and I check the live site before Phase 2 begins.

## Step B: Phase 2 (preview only, after the live gate passes)
Same scope as the revised plan you reviewed:
- 2.1 Page purpose review: homepage, `/services`, service, 26 city pages, 4 county pages, `/locations`, blog index and 78 articles. No merges or URL changes.
- 2.2 Commercial and heavy duty content, using only photos that exist in the project, with their source documented and alt text that describes what they show.
- 2.3 Less repeated city text. Local details only where they are checked and useful. Approved regional phone numbers stay as they are.
- 2.4 Links between related pages, in context.
- 2.5 Blog facts and dates audit. Unconfirmed claims are reported, not rewritten.
- Each task: baseline, edit, fresh build and tests, mobile checks at 360/390/414, factual review, report. Nothing is published until you approve it.

## Technical details
- Files for Step A: `src/pages/PrivacyPolicy.tsx`, `Terms.tsx`, `GetQuote.tsx`, `ThankYou.tsx`, the services contact card component, and the HTML sitemap page data. Add the held phrases to `scripts/prerender.test.cjs`.
- Reports: update `.lovable/seo-phase-1-report.md`, `claim-register.md`, `seo-change-log.md` and `roadmap.md`.
