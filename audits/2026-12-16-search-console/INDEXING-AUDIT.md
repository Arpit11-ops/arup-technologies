# Search Console indexing audit

**Date** · 16 December 2026. Read directly from the owner's signed-in Search Console (domain property `aruptechnologies.com`) through Chrome DevTools. Every sitemap URL was checked with URL Inspection.

## Summary

28 of the 31 sitemap pages are indexed. The 3 that aren't were all queued for priority crawling on 16 December. No manual actions, security issues or HTTPS problems were found. The biggest gap isn't technical: Google reports **no external links** to the site.

## Sitemap and coverage

| Check | Result |
| --- | --- |
| Sitemap | `sitemap.xml` read successfully on 12 Dec 2026 with 30 URLs. It now lists 31; Editing Studio was added on 16 Dec. |
| Page indexing report (data to 11 Dec) | 31 indexed, 20 not indexed across six reasons |
| URL Inspection, all 31 sitemap URLs (16 Dec) | 28 indexed, 3 not indexed |
| Manual actions | None |
| Security issues | None |
| HTTPS | 17 HTTPS pages, 0 non-HTTPS |
| Breadcrumbs | 14 valid, 0 invalid |
| Core Web Vitals | Not enough real-visitor data for mobile or desktop |

## The three pages not indexed

| Page | Status before 16 Dec | Action |
| --- | --- | --- |
| `/services/ai/` | Discovered – currently not indexed; never crawled | Indexing requested 16 Dec |
| `/services/websites/` | URL is unknown to Google | Indexing requested 16 Dec |
| `/work/editing-studio/` | URL is unknown to Google (published 16 Dec) | Indexing requested 16 Dec |

Both service pages return 200 with `index, follow` and a self-referencing canonical, are in the sitemap, and are linked from several indexed pages. Nothing on the page blocks them. Google has simply not crawled them yet.

Indexing was also requested on 16 Dec for `/work/content-studio/` and `/work/beosam/`. Both were already indexed, so the requests ask Google to recrawl their new content.

## Not-indexed reasons (Page indexing report)

| Reason | URLs | Assessment |
| --- | --- | --- |
| Page with redirect | `https://aruptechnologies.com/`, `http://www.aruptechnologies.com/`, `http://aruptechnologies.com/`, `/contact.html` | Intended 301 redirects to canonical URLs. "Validation failed" is expected because redirects are never indexed. **Do not re-validate.** |
| Crawled – currently not indexed | `/AGENTS.md`, two Satoshi font files, `favicon.ico` (twice), `manifest.webmanifest` | Not web pages. Expected. **Do not re-validate.** |
| Alternate page with proper canonical tag | `/contact/?service=ai`, `?service=hosting`, `?service=hosting&plan=business-care`, `?service=hosting&plan=website-care`, `?service=websites`, and `http://www.aruptechnologies.com/services/` | Pre-filled enquiry links correctly canonicalise to `/contact/`. Working as intended. |
| Discovered – currently not indexed | `/services/ai/`, `/services/websites/` | The real issue. Indexing requested on 16 Dec. |
| Not found (404) | `https://aruptechnologies.com/about.html` (last crawled 12 Aug) | Now redirects. Validation passed 12 Dec. |
| Duplicate without user-selected canonical | `http://www.aruptechnologies.com/about/` | HTTP variant. Validation passed 12 Dec. |

## Links

- **External links: 0.** Google has found no other site linking to aruptechnologies.com. This limits how often Google crawls the site and how much it trusts it, and it is likely why new pages wait in "Discovered". It also matters for AI answers, which cite sources other sites vouch for.
- **Internal links:** 121 counted. The most-linked pages are How we work (28), About (24) and Home (20). Services and Work are linked 11 times each, Beosam 6.

## Search performance (28 days to 14 Dec)

8 clicks, 397 impressions, 2% CTR, average position 20.7. Clicks come from the brand query "arup technologies". "shopify redesign" (3 impressions) is the first buyer query to appear.

## Recommendations

1. **Wait, don't re-request.** Re-check the queued pages around 23 December (11 by the end of 16 December). Requesting again does not move them up the queue.
2. **Earn external links.** In order of effort:
   - Add the website link to the Instagram, Threads and X profiles, and the Facebook page. Instagram, Threads and X have it; confirm Facebook's Website field.
   - **Client credit links, done 16 Dec.** A small credit after the copyright line, linking to that project's case study:

     | Site | Credit | Links to | How it is set |
     | --- | --- | --- | --- |
     | beosam.com | Crafted by Arup Technologies | `/work/beosam/` | Shopify theme `sections/footer.liquid` and builder `sitefooter.py` (client-approved) |
     | nomorechemfear.com | Designed & developed by Arup Technologies | `/work/nomorechemfear/` | `components/Footer.tsx` in `nomorechemfear-next` |
     | picl.co.in | Designed & developed by Arup Technologies | `/work/picl/` | `src/components/Footer.tsx` in `orchids-perfect-innovative-it-solutions-main` |
     | gtdrivepro.com | Designed & developed by Arup Technologies | `/work/gt-drive/` | `components/Footer.tsx` in `gt-drive-website` |
     | akashtech.in.net | Designed & developed by Arup Technologies | `/work/akash-tech/` | `akash-tech-site/src/components/Footer.tsx` in `akash-tech` |
     | sonipatnews.in | Designed & developed by Arup Technologies | `/work/sonipat-news/` | must-use plugin `wp-content/mu-plugins/arup-credit.php` |

     Keep these when editing those sites. Still to ask: Brahhm. Kristell's footer credits AR Solutions and JKuber's credits Nexa Web Solutions; both are undecided.
   - Create a Google Business Profile if eligible, and check Shopify Partner Directory eligibility.
   - List Arup on Clutch, GoodFirms and DesignRush, and create a LinkedIn company page.
3. **Strengthen internal links to the two unindexed services.** Done 16 Dec: descriptive links beside Selected work on the homepage, and an In practice section on How we work linking both services and their case studies.
4. **Leave the "failed" validations alone.** The redirect and asset groups are correct as they are.
5. **Stop deploying unchanged files.** Deploys now use `rsync --checksum` (from 16 Dec), so unchanged files keep their date. In practice this saves little: each Next.js build gives every page a new build ID and new script file names, so almost every file changes on any release. Treat `Last-Modified` as release-level, not page-level.
