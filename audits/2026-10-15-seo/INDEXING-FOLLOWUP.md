# Search Console page indexing follow-up

**Evidence:** Owner screenshot and `C:/Users/arpit/Downloads/aruptechnologies.com-Coverage-2026-10-15.xlsx`, followed by direct inspection of all issue-detail and indexed-page tables in the owner's signed-in Google Search Console Chrome window on 15 October 2026. The report's latest dated update is **9 October 2026**: **6 indexed and 11 not indexed URLs**.

| Search Console reason | URLs shown | Exact examples and interpretation |
|---|---:|---|
| Page with redirect | 3 | `https://aruptechnologies.com/`, `http://aruptechnologies.com/`, `http://www.aruptechnologies.com/`. These are non-canonical origin variants; earlier sampled live checks showed one-hop 301s to `https://www.aruptechnologies.com/`. |
| Crawled – currently not indexed | 5 | `https://www.aruptechnologies.com/favicon.ico?favicon.3c13iubec_y0i.ico`, `https://www.aruptechnologies.com/manifest.webmanifest`, `https://www.aruptechnologies.com/favicon.ico`, `https://www.aruptechnologies.com/contact.html`, and `http://www.aruptechnologies.com/contact.html`. Three are browser assets and two are historical contact URLs. No intended canonical content route is in this group. |
| Not found (404) | 1 | `https://aruptechnologies.com/about.html`, last crawled 12 August. A local `/about.html` redirect fallback was added; prefer an nginx 301 to `/about/` when hosting access allows. |
| Duplicate without user-selected canonical | 1 | `http://www.aruptechnologies.com/about/`, a non-canonical HTTP variant of the indexed HTTPS About route. |
| Alternate page with proper canonical tag | 1 | `http://www.aruptechnologies.com/services/`, a non-canonical HTTP variant of the indexed HTTPS Services route. |

**Indexed-page detail:** The six indexed examples are exactly `/`, `/services/`, `/work/`, `/how-we-work/`, `/about/`, and `/contact/` on `https://www.aruptechnologies.com`. Last crawls range from 7 September (Services) to 8 October (About). This confirms the six intended live routes were reported indexed as of the 9 October update. It does not guarantee ranking or reflect later deployments.

**Next action:** Deploy the old `.html` redirect fallbacks and prefer server 301s. Then inspect the newly published `/ai-workflow-automation/` route after Google crawls it. The `Failed` labels reflect prior validation attempts on groups containing expected redirects and assets; they are not evidence that the six intended canonical pages failed to index.

**Google's definitions:** https://support.google.com/webmasters/answer/7440203
