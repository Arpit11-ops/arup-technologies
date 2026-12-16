# Arup Technologies — Search and inquiry audit

**Date:** 15 October 2026 (Asia/Calcutta)  
**Scope:** Public six-route website, current `web/` source and static export, and the owner-supplied Search Console ZIP exported 15 October 2026. This is an evidence-led FLOW Find → Leverage → Optimize → Win review.

**Implementation status, 15 October:** A seventh, focused AI/workflow page and lead-event instrumentation have been built locally and verified with a production build. They are not yet part of the six-route live baseline described below. The local export adds `/contact.html` and `/about.html` redirect fallbacks and omits `.htaccess`.

## Decision summary

The site is technically discoverable and has six working canonical routes. It has not yet demonstrated non-brand search acquisition at a scale that can reasonably be expected to produce inquiries. Search Console recorded **9 clicks from 203 property-level impressions** over the 34 dates present (9 September–12 October). All 9 page-attributed clicks went to Home. The 27 visible queries account for only 7 clicks and 82 impressions; their clicks are on “arup technologies” and “arup.” The remaining 2 clicks and 121 impressions are hidden from the query export, so their intent is unknown.

The lack of inquiries is therefore **not evidence that the page or form alone is failing**. One owner-authorized, clearly labeled valid form submission returned HTTP 200 and “Your inquiry has been sent” on 15 October 2026. The owner confirmed the test arrived in the business inbox. This establishes delivery for that controlled submission, though there is no site-owned measurement yet for WhatsApp clicks, confirmed bookings, or qualified leads.

The proposed free call should become a named, bookable offer: **Free 30-minute operations diagnostic**. The visitor brings one repetitive or expensive workflow; Arup examines practical options across existing SaaS, automation, and AI, then recommends a next step. The owner chose **Google Calendar appointment schedules** as the booking mechanism. A live calendar URL has not yet been supplied.

Google does not offer a guaranteed route to the top result. The practical goal is qualified visibility for specific buyer problems and confirmed conversations, measured separately.

## Evidence and limitations

| Source | What it supports | Limit |
|---|---|---|
| Search Console ZIP: Chart, Queries, Pages, Countries, Devices, Filters | Search impressions, clicks, CTR, and average position for Web search | Query rows are privacy-limited; no conversion or index-coverage data |
| Connected Search Console domain property through Windsor.ai, read 15 October | Query–page and country–page cuts, plus submitted sitemap status | Query–page rows still omit privacy-limited terms; connector does not expose Page indexing, Manual actions or Core Web Vitals reports |
| Live six routes, robots.txt, sitemap.xml, source `web/`, and one owner-authorized form submission | Current public HTML, metadata, internal paths, implementation, an HTTP 200 form acceptance, and owner-confirmed inbox delivery | Not account-level Google indexing or a guarantee that every future message delivers |
| Headless Chromium desktop Home and mobile Contact | Runtime rendering and sampled network requests | Not a Core Web Vitals field measurement or complete user test |
| Local SEO runtime checks | No configured GSC/GA4/CrUX API credentials; PageSpeed API returned 429; local Unlighthouse launcher failed to find `npx` | No defensible mobile performance score in this audit |
| Google Search Central documentation | Metric definitions, aggregation differences, and ranking guidance | General Google guidance, not a diagnosis of this site's ranking algorithm |

**Source file:** `C:/Users/arpit/Downloads/aruptechnologies.com-Performance-on-Search-2026-10-15.zip`.  
**Official methodology:** [Search Console performance data](https://support.google.com/webmasters/answer/17011364), [data discrepancies](https://support.google.com/webmasters/answer/17010575), [people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).

## Baseline to preserve

| Measure | Value | Interpretation |
|---|---:|---|
| Property impressions | 203 | Search appearances, not visitors |
| Property clicks | 9 | Search-result clicks, not leads or unique people |
| CTR | 4.43% | 9 / 203; highly variable at this sample size |
| Average position | ~21.0 | Mix of queries and locations; not a rank for one keyword |
| Exact-name “arup technologies” | 5 clicks / 20 impressions | At least 56% of all clicks are on the exact brand term |
| Named-query coverage | 7 clicks / 82 impressions | 2 clicks and 121 impressions cannot be assigned to a visible term |
| Home | 9 clicks / 148 page impressions | All page-attributed clicks landed here |
| Services | 0 / 22, average position 7.86 | Too little volume and no query-page mapping to conclude intent fit |
| Work | 0 / 29, average position 12.45 | Same qualification |
| India | 5 / 67 | Target market supplied 5 of 9 clicks |
| United States | 0 / 51 | High impression share with no clicks; query mix unknown |
| Desktop / mobile | 6 / 142 and 3 / 60 | Different search mixes; positions are not directly comparable |

The Pages table totals 238 impressions because it is grouped by URL; the property chart totals 203. These must not be added or treated as competing site totals. The export says “Last 3 months,” but the daily chart has rows only from 9 September through 12 October. It does not establish why earlier days are absent. An early/late 17-day comparison changed from 112 impressions/5 clicks to 91 impressions/4 clicks; average position improved, but the mix could have changed. There is no demonstrated sustained growth.

### Connected Search Console follow-up, 15 October

The connected `sc-domain:aruptechnologies.com` property returned daily rows for 10–12 October and query–page rows for 9 September–12 October. They agree with the export's visible-query pattern: the only visible query–page clicks are `arup technologies` (5, Home) and `arup` (2, Home). The other query–page rows are mostly brand misspellings, similarly named entities, or adjacent Arup terms; there is no visible clicked buyer-intent service query. This is a bounded conclusion because privacy-limited query clicks remain hidden. The query–page view also confirms that the five visible exact-brand clicks landed on Home; its other five site pages showed only impressions for that term.

The connected Sitemaps data shows `https://www.aruptechnologies.com/sitemap.xml` submitted with **6 URLs, 0 reported errors and 0 warnings**, submitted 11 September and last downloaded 5 October. This confirms submission and a successful sitemap fetch in the available connector data; it does **not** establish that all six URLs are indexed. Page indexing, Manual actions and Core Web Vitals still require the corresponding Search Console reports or screenshots. Windsor.ai currently lists Search Console as the only connected data source; GA4 is not yet connected.

## Findings, ranked

### High — Limited discovery beyond the name

The visible query clicks come from “arup technologies” (5) and “arup” (2). No visible generic service query generated a click. Six distinct services share `/services/`, whose title is “Services — Arup Technologies” and H1 is “Six capabilities. One connected delivery team.” That is coherent brand positioning but gives a searcher with one problem limited page-level specificity. The hidden query gap prevents a claim that no generic queries appeared at all.

**Action:** Get the GSC page+query view; research actual India buyer phrasing; build the first dedicated problem/service page around AI and workflow automation only after collecting real process examples and proof. Expand to Shopify operations/build, SEO, and other services where Arup has distinct evidence. Test progress with non-brand impressions and qualified-call bookings, not raw page count.

### High — The free call is not a distinct, bookable offer

The homepage hero says “Talk on WhatsApp.” Lower sections mention “A 30-minute call” and “The first conversation is free,” but do not explain its scope, the client takeaway, or a calendar booking path. The Contact form is a broader project inquiry, while the proposed call is specifically about business operations, AI, automation, and SaaS decisions.

**Action:** Shape a dedicated free operations diagnostic offer. Put a prominent calendar CTA in the relevant Home diagnostic path and Contact experience, with WhatsApp as a fallback. Keep the broader service journey legible for visitors who need web, marketing, or SEO help. Link to an owner-controlled Google Calendar appointment schedule once created.

### High — Lead measurement is unverified

Source shows the form posts to `/api/contact.php`; the public endpoint returned 422 for a deliberately empty JSON POST. After owner authorization, one clearly labeled valid test was submitted on 15 October 2026. The endpoint returned HTTP 200 with `{"message":"Your inquiry has been sent. We will reply within one business day."}` and the owner confirmed receipt in `contact@aruptechnologies.com`. GA4 was then installed and deployed, but the new local CTA/form event instrumentation has not been deployed or verified in GA4. A booking-link click will not prove a booking occurred.

**Action:** Deploy and verify the local CTA/form events in GA4, then track confirmed booking, attended call, qualified opportunity, and form success/error separately. Use consent-aware analytics setup and manually reconcile calendar bookings until confirmed-booking measurement is available.

### Medium — Technical performance and hosting configuration

All six canonical URLs returned 200 with unique titles/descriptions, one H1 each, crawlable server-rendered content, and valid sampled JSON-LD. Robots and sitemap list the right routes. However, sampled hashed CSS/JS and media responses lacked `Cache-Control`; sampled CSS/JS were sent without gzip/Brotli even when accepted. Chromium saw five 404 requests for Next.js `__next.<route>.__PAGE__.txt` prefetch files. The exported files instead contain `__next.<route>.txt`; clicking Work still navigated successfully in a sample. The additional requests and console noise should be repaired, then measured. PageSpeed Insights returned 429, so no reliable LCP, INP, CLS or performance score is available.

**Action:** Configure nginx static-asset caching and compression; trace the Next export/prefetch naming mismatch in a local reproduction and verify cross-route navigation. Measure mobile Core Web Vitals after the fix. Do not claim a ranking lift from caching alone. A local Unlighthouse attempt could not start because its launcher could not find `npx`; no score was inferred from that failure.

### Medium — Old URL and exposed Apache file

`/contact.html` has 2 page impressions in the export and appears twice among crawled-but-unindexed examples; it currently returns 404. The historical `/about.html` URL appears as the sole 404 indexing example. Local static fallbacks now redirect these to `/contact/` and `/about/`; server 301s are preferable. Production nginx also serves `/.htaccess` publicly as a downloadable file; nginx ignores its Apache rewrite/header rules. The intended headers were absent in sampled responses. This is a hosting hygiene and security issue, not a proven cause of low rankings.

### Open — Indexing, authority, local eligibility, and lead quality

The public sitemap is available and connected Search Console data confirms six submitted URLs with no reported sitemap errors. The owner's Search Console report, read directly in signed-in Chrome, shows **all six intended live canonical routes indexed** on its latest dated update, 9 October 2026. Its 11 excluded URLs are three origin redirects, five assets/old contact URLs, one old `/about.html` 404, and two non-canonical HTTP variants of About and Services. None is a missing canonical live content page; see [INDEXING-FOLLOWUP.md](INDEXING-FOLLOWUP.md) for exact URLs. This lowers indexing as an explanation for zero inquiries. Manual actions and Core Web Vitals reports were not supplied or exposed by the connector. No backlink or business-profile account data was available. Do not claim that a Google Business Profile is eligible without confirming real staffed premises or service-area eligibility. No first-party lead conversations, objections, or close rates were supplied.

## Content and proof direction

1. **AI and workflow automation:** Explain the business problems, what the diagnostic examines, when off-the-shelf SaaS is preferable to custom work, what a small automation pilot looks like, risks and human review, and an honest next step. Use a real anonymized workflow only with permission.
2. **Case studies:** Give each strong project an indexable story only when the problem, Arup role, method, and defensible result can be documented. HRMS, Employee System and Content Studio are relevant to operations; do not invent time or cost savings.
3. **Shopify:** Separate build capability from ongoing operations. Beosam is proof of maintenance for a store another team built; preserve that distinction.
4. **Local trust:** Confirm the actual Bengaluru/Delhi NCR business footprint, public contact facts, and profile eligibility before adding location claims or local markup.
5. **Avoid scaled filler:** Do not generate numerous near-identical city/service pages or publish generic AI articles purely to chase keywords. Google recommends useful first-hand content rather than search-engine-first volume.

## Success measures for the next review

- 28-day non-brand impressions and clicks for **chosen problem-intent queries** (query privacy and GSC grouping caveats retained).
- Landing page and offer page engagement by source, after analytics is installed.
- Calendar CTA clicks, confirmed bookings, attended diagnostics, qualified opportunities, and attributed revenue.
- Form success/error rate and confirmed inbox delivery.
- Index status of priority pages; mobile LCP, INP, CLS once measurable.
- Review in equal 28-day windows; keep branded and non-branded queries separate. Do not set a “#1 on Google” date or infer causality from a short ranking swing.
