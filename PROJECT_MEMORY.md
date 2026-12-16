# Arup Technologies Project Memory

Last verified against the public domain: 2026-12-16 (Asia/Calcutta).
This is the current handoff. Earlier handoffs are retained in
`PROJECT_MEMORY_ARCHIVE_2026-10-15.md` at the workspace root and in `web/`.
Dated implementation and deployment claims in those archives are history, not
instructions for the current site. Keep this file and `web/PROJECT_MEMORY.md`
in sync whenever the current state changes.

## December 16 client credit links and three new case studies

- New case studies: `/work/gt-drive/`, `/work/akash-tech/` and
  `/work/sonipat-news/` (Websites group, not featured). Screenshots are real
  captures of the live sites, desktop and phone, with ads hidden and the browser
  scrollbar cropped. The Work archive now has 17 projects; the sitemap 34 URLs.
- Six client sites carry a small footer credit after the copyright line,
  linking to their own case study: Beosam "Crafted by Arup Technologies";
  NoMoreChemFear, PICL, GT Drive, Akash Technologies and Sonipat News
  "Designed & developed by Arup Technologies". Full table, with where each is
  set, in `audits/2026-12-16-search-console/INDEXING-AUDIT.md`. Keep them when
  editing those sites.
- The four Next.js client sites are static exports served from
  `/home/<user>/public_html` on the VPS (users `gtdrivepro`, `nomorechemfear`,
  `picl`, `akashtech`). Their GitHub repos (`gt-drive-website`,
  `nomorechemfear-next`, `orchids-perfect-innovative-it-solutions-main`,
  `akash-tech`) were verified to rebuild the live pages exactly before any edit,
  and now hold the credit on their default branches. GT Drive's favicon tags,
  previously hand-added on the server, are now in its source.
- Deploys to those sites copy the new build over the webroot without deleting
  (GT Drive keeps its PHP contact handler), after a `/root/backups/<domain>-
  before-arup-credit-*` backup, and only when every built page matches the live
  page's visible text apart from the intended change.
- Sonipat News (WordPress) gets its credit from the must-use plugin
  `wp-content/mu-plugins/arup-credit.php`, so theme updates cannot remove it.
- Indexing requested on 16 Dec for 11 pages; re-check about 23 Dec.
- Not yet credited: Brahhm (to ask), Kristell (credits AR Solutions) and
  JKuber (credits Nexa Web Solutions). Aalokik, Urban Saints and Surender Law
  Firm show a suspended page at their old host; the portfolio does not link
  to them.

## December 16 Content Studio and Editing Studio release

- `/work/content-studio/` now walks through one post: live product facts,
  the three-tier FSSAI claims check, one brand's rules at a time, founder
  approval of on-image text and stills, and a fixed output package. Client
  named (Brahhm Arpan Organic and its brands); Arup runs it, the founder
  approves. The early dashboard gets one line only.
- New `/work/editing-studio/`: Arup's video studio (set up 3 Dec 2026) for
  BEOSAM, Brahhm and Arup. Cards use frames from Arup's own capability film,
  not client creative. Text only until the owner supplies approved posters.
- Corrected live claims: removed "performance signals", "interface design"
  and the "claims-review queue". The Content Studio images are generated
  concept artwork and are now labelled that way, including on the AI service.
- Case studies share `app/(website)/work/[slug]/case-studies.tsx`, which
  supplies title, intro, FAQs (FAQPage markup) and body per slug.
- 33 of 33 live pages matched; sitemap 31 URLs; contact checksum unchanged.
  Backup: `/root/backups/public_html-before-arup-studios-20261216.I7bAhC.tar.gz`.
- Drafts with sources stay outside the public repo in `plans/`.

## December 16 Beosam case study release

- Expanded `/work/beosam/` for tracker questions Q04 and Q06: brief, custom
  theme, the bag Arup built (no cart app), a six-step launch checklist,
  marketplace work, maintenance, the operations dashboard (purpose only,
  no data, owner-approved) and four buyer FAQs with FAQPage markup. Copy
  lives in `app/(website)/work/[slug]/beosam-case-study.tsx`.
- Removed the published "76 products" figure from the Beosam page and the
  Shopify service proof. Case studies publish no client figures.
- 32 of 32 live pages matched the export; contact checksum unchanged,
  GET 405, empty POST 422. Backup:
  `/root/backups/public_html-before-arup-beosam-20261216.PTFjXf.tar.gz`.
- Next: request indexing for `/work/beosam/` in Search Console and re-run
  Q04 and Q06 in the AI Mode tracker about two weeks later.

## December 16 structured data release

- Added CreativeWork markup to all 13 case studies and FAQPage markup to
  the seven service pages and the shared FAQ on Home, Services and
  Contact. Before release, visible text on every page and all CSS module
  rules matched the live site; only the JSON-LD changed.
- 32 of 32 live HTML pages matched the export byte for byte. Four local
  component-library preview pages were deliberately left unpublished.
  The contact endpoint checksum was unchanged; GET returned 405 and an
  empty POST 422. Backup:
  `/root/backups/public_html-before-arup-schema-20261216.ryqe9o.tar.gz`.
- Git: the site was first committed since September on branch
  `december-site-and-seo`, then merged into `main` (`0779e90`) together
  with `030cff1` (contact.php via local Postfix, matching the live VPS).
  `main` is the source of truth again. Deployment archives are git-ignored.
- Second release the same day added Organization `sameAs` for Instagram
  `@aruptechnologies`, Threads `@aruptechnologies` and X `@ArupTechnologie`
  (X caps handles at 15 characters). Each was confirmed by its bio
  matching the site. Backup:
  `/root/backups/public_html-before-arup-sameas-20261216.epmfdR.tar.gz`.
- The public `export.tar.gz` (31 October site export including `api/`
  source, no credentials) was moved out of `public_html` to
  `/root/backups/public-export-removed-20261216.tar.gz`; it now returns 404.
- Facebook (`profile.php?id=61591892232915`, owner-supplied) added to
  `sameAs` later on 16 Dec. Open: founder Person markup waits on
  re-enabling the hidden founder section (`showStudioFounder`).

## December 12 worldwide positioning release

- Published the worldwide positioning across the homepage, About, Services,
  FAQ, footers and organization structured data. The old Delhi NCR URL
  returns a permanent HTTP 301 redirect to `/services/` and is out of the
  sitemap. The static export also includes a fallback redirect.
- All 30 canonical live pages matched the export. The homepage scripts and
  styles, `robots.txt`, public guides and redirect variants passed live checks.
  The contact endpoint checksum matched and GET returned HTTP 405.
- Search Console accepted the updated sitemap and queued the homepage, About,
  Services, SEO, Contact, the workflow automation guide, Shopify and AI Services
  for priority crawling. The legacy page was still recorded as indexed from its
  December 1 crawl. The next crawl will see the redirect.
- Search Console shows **Search generative AI · Include**. Two live Google AI
  Mode spot checks and the content priorities are recorded in [SEO-PLAN.md](SEO-PLAN.md).
- The static release and nginx configuration backup are in
  `/root/backups/arup-worldwide-20261212.cQ5WEL04`.

## December 10 community-component release

- Published the approved static export on the production VPS. The homepage
  closing gallery uses the existing transparent Arup Technologies wordmark,
  seven project assets, and synchronized tile motion. The reviewed release
  also includes Peak Chart with sample data, portfolio folder cards, and the
  process carousel.
- All 30 live sitemap pages and 21 sampled assets and navigation files
  matched the export. The live browser verified logo replay, chart period
  selection, the Beosam folder, and the process carousel.
- The contact PHP file kept its checksum and returned HTTP 405 for GET.
  The rollback archive is
  `/root/backups/public_html-before-arup-components-20261210.eTwuyV.tar.gz`.

## December 9 homepage release

- Published the mobile carousel caption below the centred project image and
  aligned the Marketing & search animation with its labels. The pause button
  sits clear of the labels. Live mobile checks passed at 320px and 477px.
- Published `/brand/social-preview.jpg` as the homepage share image. The live
  homepage returned the new Open Graph URL and its JPEG to a WhatsApp user agent.
- All 30 sitemap pages matched the static export. The contact endpoint checksum
  stayed the same and its GET response remained 405. The previous release is
  backed up at `/root/backups/public_html-before-arup-homepage-fixes-20261209-051251.22KizD.tar.gz`.

## December 2026 redesigned site launch

- Published the new studio site on 2026-12-08 at the existing canonical
  origin, `https://www.aruptechnologies.com`. The shared studio layout is in
  `app/(website)/`. The local `/studio/` preview is superseded by the root
  routes. Device images still live under the public `/studio/` asset path.
- All 28 canonical URLs returned 200 and matched the release. The sitemap
  includes seven service details and thirteen project details. The earlier
  Delhi NCR and AI workflow pages retain their URLs. Canonicals, Open Graph
  URLs, local assets, HTML links, and link fragments passed release checks.
- Published `/AGENTS.md` and `/llms.txt` as public site guides. The live
  contact API was excluded from the release. Its checksum was preserved, and
  live GET and empty POST validation returned 405 and 422 respectively.
- Existing GA4 measurement ID `G-8Y19J6LX51` remains active in the site.
  Local production-browser checks verified `book_call_click` for a free-call
  CTA and `generate_lead` for an accepted brief. Google reporting is separate
  from these browser checks.
- Search Console accepted the updated sitemap for the existing domain
  property on 2026-12-08. URL Inspection confirmed priority crawl requests
  for the homepage, marketplace listing service, and Content Studio case
  study. Google had already indexed the homepage. Processing of the updated
  sitemap and priority requests is pending.
- The pre-launch host backup is `/root/backups/public_html-before-arup-launch-mxe95mn2.tar.gz`.

## December 8 follow-up

- Fixed the closing gallery on wide displays and published a continuous
  autoplay loop with a pause button. Live browser checks passed at 320px,
  1280px, 1920px, 2560px, 3440px and 3840px, including reduced motion.
  The pre-fix backup is `/root/backups/public_html-before-arup-gallery-mxecsxor-verified.tar.gz`.
- Search Console processed the new sitemap successfully and reported 28
  discovered pages. Individual inspections confirmed 13 indexed, 11
  discovered but unindexed, and four unknown to URL Inspection. The homepage
  and Content Studio were indexed. Marketplace listings and Beosam were
  discovered and awaiting indexing.
- GA4 Realtime showed page views and a `book_call_click` for the live
  property. The last-30-days snapshot showed 78 active users and 301 events.
  A successful enquiry still needs confirmation in the live GA4 report.
- Reduced the homepage's initial work selection to four projects. Desktop
  and mobile production checks verified the expand control and full
  13-project work archive. The pre-change backup is `/root/backups/public_html-before-arup-home-work-mxed3it7.tar.gz`.
- The Page indexing report was dated December 4. Its 404 example was the
  legacy apex `/about.html`, last crawled August 12, and its live redirects
  now end at the canonical About page with HTTP 200. The failed redirect
  and unindexed-asset validation entries date to October. The December 6
  Breadcrumbs report showed seven valid items and zero invalid items.

## December 8 lead-focused SEO release

- Published query-aligned titles, headings, scope, buyer questions and
  enquiry paths on all seven service pages. Marketplace Listings, Shopify
  and Sonipat marketing are the lead priorities. The automation service
  and the decision guide now serve distinct search intents and link to
  each other and Content Studio. The plan and baseline are in [SEO-PLAN.md](SEO-PLAN.md).
- Service enquiry links prefill the appropriate project brief, and GA4
  events carry a known service slug without using visitor contact data.
  Desktop and mobile tests verified the event payloads with a simulated
  accepted form response. Live contact endpoint validation passed.
- Verified all 28 public HTML responses, titles, canonicals, schema and
  links against the release. Search Console confirmed indexing requests
  for Shopify and AI Services. The pre-release backup is `/root/backups/public_html-before-arup-seo-mxefld3u.tar.gz`.

## December 8 international positioning and buyer guides

- Repositioned the homepage and broad commercial routes for remote work
  worldwide, with Sonipat as the actual studio base. The Delhi NCR route
  continues serving local searches. Marketplace listing services support
  brands selling on Indian marketplaces, including overseas brands.
- Published the Shopify redesign and marketplace catalogue checklists.
  Verified all 30 public pages, guide links and preselected enquiries on
  desktop and mobile. Search Console accepted the updated sitemap.
- Created and verified the event-scoped Service custom dimension in GA4
  using `service_slug`. The pre-release backup is `/root/backups/public_html-before-arup-international-mxefzr1d.tar.gz`.
- Search Console reported the 30-URL sitemap as successful and confirmed
  priority crawls for both buyer guides. [SEO-PLAN.md](SEO-PLAN.md) records
  the international baseline and December indexing and visibility checks.

## December 8 mobile loading release

- Published responsive versions of the homepage gallery images and gave
  the central PICL device photo loading priority. The Satoshi family is
  served as one locally hosted variable font for weights 300 through 900.
  The file came from [Fontshare](https://www.fontshare.com/fonts/satoshi).
- In three cold-cache runs per build at 390×844, 2× pixel density, 150 ms
  network latency, about 1.6 Mbps and 4× CPU slowdown, median LCP fell
  from 2.07 s to 1.64 s on the homepage and from 1.28 s to 1.13 s on the
  Shopify service page. Homepage image and font transfers went from
  about 541 KiB to 373 KiB. These results come from browser lab tests.
- Verified the live hero carousel, desktop opening animation, Shopify
  enquiry link, all 30 sitemap pages and contact API validation. The
  previous release is backed up at
  `/root/backups/public_html-before-arup-mobile-speed-20261208.tar.gz`.

## December 8 Shopify redesign and quote release

- Published the US and UK research’s first content update on
  `/services/websites/`. It covers draft-theme previews, mobile shopping
  and launch checks, uses the Beosam case study as proof, and opens a
  project quote with Websites selected. The existing free-call action
  continues to open WhatsApp.
- Search Console confirmed the Shopify redesign checklist was indexed.
  The Shopify service and Beosam case study were discovered and awaiting
  indexing at the time of this update.
- Verified the live static release across 30 sitemap pages. Desktop and
  mobile browser tests checked the FAQ, proof and checklist links, quote
  preselection, and `book_call_click` and `generate_lead` service tags.
  The form test used an intercepted endpoint response. The previous
  release is backed up at
  `/root/backups/public_html-before-arup-shopify-brief-20261208.tar.gz`.

## December 8 portfolio image release

- Published two device scenes with believable workplaces and original
  screen artwork. NoMoreChemFear uses a classroom lab, and Content Studio
  uses an e-commerce operations office. The homepage hero, closing gallery,
  and portfolio cards share the scenes and their lighter phone versions.
- The software service now shows Arup’s sanitised HR management dashboard.
  Live checks covered all 30 sitemap pages, the responsive images, the
  four-project homepage default, and wide gallery autoplay and pause.
- The previous release is backed up at
  `/root/backups/public_html-before-arup-natural-assets-20261208.tar.gz`.

## December 8 workflow automation release

- Published three scoped pilot examples on `/services/ai/` and used
  Content Studio to show how a claims-review queue works. The automation
  brief opens the existing enquiry form with AI workflow automation selected.
- Search Console reported the workflow guide and Content Studio indexed.
  The commercial AI URL was reported as unknown at inspection. It returns
  200 and is linked in the sitemap and from both indexed pages.
- Desktop and mobile tests confirmed the reciprocal links, preselected
  service, and the GA4 event payloads using an intercepted form response.
  All 30 public pages matched the build. The previous release is backed up at
  `/root/backups/public_html-before-arup-workflow-pilot-20261208.tar.gz`.

## December 8 hero motion release

- Changed the headline to “Your next,” with a single type-and-delete pass
  through website, Shopify store and web app before settling on “digital
  project.” Screen readers get a stable heading.
- Added automatic desktop movement to the seven hero cards, with depth
  based on distance from the centre. The loop pauses on hover, keyboard
  focus, manual pause and when off screen. Mobile uses native swipe and
  arrow controls. Reduced motion uses a stable headline and gallery.
- Added original device scenes for the HRMS dashboard and JKuber website.
  The previous release is backed up at
  `/root/backups/public_html-before-arup-hero-motion-20261208.tar.gz`.

## Historical production baseline

- Canonical public origin: `https://www.aruptechnologies.com`.
- Seven live routes: `/`, `/services/`, `/ai-workflow-automation/`, `/work/`,
  `/how-we-work/`, `/about/`, and `/contact/`. Each returned HTTP 200 on
  2026-10-15 after the SEO v3 deployment.
- The six individual service routes export from `app/services/[slug]/` and are live with the redesigned editorial service template.
- On 2026-10-31, all six service page titles and descriptions were updated to
  lead with Delhi NCR and retain Sonipat or India as the supporting region.
  The live pages returned HTTP 200 after deployment and the SEO page was
  submitted for a fresh Search Console crawl.
- On 2026-10-31, the approved Beosam case study launched at `/work/beosam/`.
  It documents Arup's brand direction, Shopify development, product systems,
  commerce operations, and launch verification using approved work evidence.
  The route is included in the sitemap and returns HTTP 200.
- On 2026-10-31, the individual service template and Beosam case-study page
  were redesigned around the shared route signal, structured proof rails,
  responsive media, FAQ details, and conversion contact flow. The updated
  export was deployed after a dated public_html backup.
- All seven live HTML pages, `sitemap.xml`, `robots.txt`, and the new
  `about.html` and `contact.html` fallbacks matched the SEO v3 export byte
  for byte after deployment.
- `http://aruptechnologies.com/`, `https://aruptechnologies.com/`, and
  `http://www.aruptechnologies.com/` each returned a one-hop HTTP 301 to
  `https://www.aruptechnologies.com/`.
- Sampled self-hosted Satoshi font files and a Next.js CSS asset returned 200.
- The public `/api/contact.php` endpoint returned 405 for GET and 422 with
  the expected validation message for an empty JSON POST. One owner-authorized,
  clearly labeled valid test on 2026-10-15 returned HTTP 200 and "Your inquiry
  has been sent." The owner confirmed that this test arrived in the business
  inbox, verifying delivery for this controlled submission.
- Response headers identified `nginx/1.24.0 (Ubuntu)`. The deployed
  `/.htaccess` file was publicly downloadable, and its three intended
  response headers were absent from the sampled page response. Nginx does not
  use Apache `.htaccess` directives; confirm the actual hosting configuration
  before changing server rules. The hosting provider has not been independently
  verified.
- Local Git HEAD at verification: `8cb662d` (2026-09-14,
  "Improve website SEO and deployment foundation"). The local `web/`
  checkout already contained unrelated untracked ZIP and preview files;
  do not remove them as part of routine work.

## Project and product

### Ownership and operating model

Arup Technologies is operated by one person: **Arpit Saini**. Arpit handles the
strategy, design, development, SEO, analytics, client delivery, and operations.
This is an internal operating fact. Public positioning should present Arup as a
capable, founder-led digital studio with direct senior involvement, without
highlighting that it is a solo operation or inventing staff, departments,
account managers, or a larger team.

Arup Technologies is an AI-powered digital agency for Indian SMB founders,
D2C brands, startups, and growing teams. It presents one accountable team for
websites and Shopify, digital marketing, SEO, software, apps, and AI/workflow
automation. Primary conversion is WhatsApp; secondary conversion is the
project inquiry form.

| Route | Current purpose |
|---|---|
| `/` | Full-stack offer, proof rail, selected work, founder diagnostic, services, process, and contact |
| `/services/` | Six capabilities in a scroll-driven desktop cylinder with readable mobile stories |
| `/services/<service>/` | Dedicated SEO and lead page for each capability |
| `/work/` | Editorial archive of 13 projects with category filters and honest Arup roles |
| `/how-we-work/` | Discover, Shape, Build, Optimize process and sample artifacts |
| `/about/` | Operating beliefs, capability studies, and Sonipat/Delhi NCR footprint |
| `/contact/` | Standalone project inquiry and direct contact channels |

The Home selected-work experience includes six featured projects. The
`specs/work-experience/` "Project Cinema" proposal is historical design
material; the live implementation is the source of truth. Do not assume that
its old "pending implementation" status still applies.

## Design and content truth

- Self-hosted Satoshi; Onyx `#0A0A0A`, Bone `#F5F1EB`, Ember
  `#EA5B2E`. Arup Blue is retired.
- The active composition is Bone-first, cinematic and media-led, with Onyx
  contrast, restrained Ember routes and spotlights, and sparse contour
  geometry. Avoid generic agency templates, fake proof, nested cards, blue or
  purple gradients, glassmorphism, and bouncing motion.
- Generated Arup capability studies tell service stories and must remain
  labeled as studies. The Work archive uses authentic project imagery and
  states the precise role Arup played. Beosam: Arup designed and built the
  live Shopify theme (live since 9 October 2026, replacing the previous
  theme), built its own bag drawer so no cart app is needed, handles the
  marketplace listings, and maintains the store on an ongoing basis
  (owner-confirmed 16 December 2026). Older notes calling it a store built
  by another team are wrong. Case studies publish no client figures.
- Respect reduced-motion preferences, visible keyboard focus, readable
  contrast, and honest image alt text. Use `design/brand.md`, `PRODUCT.md`,
  and `DESIGN.md` for brand and design details.

## Architecture and key files

- Git repository and Next.js application: `web/`; the parent workspace is
  not a Git repository.
- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Motion, Lenis,
  and pnpm. `web/next.config.ts` uses `output: "export"`,
  `trailingSlash: true`, and unoptimized images. There is no GitHub Pages
  `basePath` or `assetPrefix`.
- `web/app/` holds the seven live route entries, route metadata, sitemap,
  and robots.
  `web/components/` holds the page experiences and shared navigation/contact
  UI. `web/lib/work.ts`, `services.ts`, `content.ts`, and `utils.ts`
  hold project records, service copy, shared copy, and public URLs.
- `web/lib/utils.ts` defines `SITE_URL`, the WhatsApp destination, and
  `CONTACT_EMAIL` (`contact@aruptechnologies.com`). Public asset paths
  are root-relative through `assetPath()`.
- On 2026-10-15, the local root layout gained the Google Analytics component
  from `@next/third-parties` with GA4 measurement ID `G-8Y19J6LX51`. A fresh
  `pnpm build` passed and all six exported pages include the tag configuration.
  The export was deployed on 2026-10-15; all six live HTML pages include the
  ID and match the local export. Windsor.ai now reads GA4 property `559094497`
  (`aruptechnologies`); an initial 14–15 October data read returned no rows.
  Browser-side collection and GA4 Realtime remain to be verified.
- A subsequent build added `ConversionAnalytics` for WhatsApp, email,
  and future calendar link clicks (`contact_click`), plus `generate_lead`
  after an accepted contact-form submission. These events send no visitor form
  contents. The SEO v3 export containing this instrumentation is deployed;
  actual event collection has not been verified.
- The current local build adds instant canonical HTML redirect fallbacks for
  historical `/contact.html` and `/about.html` and stops exporting the Apache
  `.htaccess` file. Production nginx still needs the old public file removed
  and its cache/header rules configured; server 301s are preferable.
- The SEO v3 build adds `/ai-workflow-automation/` with a practical
  SaaS/automation/AI/custom decision guide, honest Content Studio proof, and
  a free 30-minute diagnostic request through WhatsApp. The owner has not yet
  created a Google Calendar appointment schedule, so the page does not claim
  direct booking. The route is linked from Home and Services and listed in the
  seven-URL sitemap. `pnpm build` passed and desktop/mobile layouts were
  inspected on 2026-10-15. The route was deployed and returned HTTP 200.
- The latest static deployment folder is at workspace root
  `site-update-seo-2026-10-15-v3/`. It contains the seven-route export,
  `contact.html`, `about.html`, and GA4 lead events; it excludes
  `api/` to preserve the production Postfix-backed contact endpoint and
  excludes `.htaccess`. Copying over existing files will not delete the old
  public `.htaccess`; remove or deny that file separately in nginx hosting.
  The earlier `v2` folder lacks the `about.html` fallback and is superseded.
- The form in `web/components/contact.tsx` validates in the browser and
  sends JSON to `/api/contact.php`. The PHP source is
  `web/public/api/contact.php`; it validates and rate-limits before sending
  through authenticated Zoho SMTP to `contact@aruptechnologies.com`.
  The live VPS copy differs: it uses local Postfix at `127.0.0.1:25` without
  SMTP authentication. Preserve the live `api/` directory during static
  deployments until the source is reconciled. The browser does not open a
  prefilled email draft.

## Hosting and deployment

- Production domain: `https://www.aruptechnologies.com`.
- GitHub repository: `https://github.com/Arpit11-ops/arup-technologies`;
  default branch: `main`.
- Build from `web/` with `pnpm build`; the deployable static site is
  `web/out/`. Upload its contents to the hosting document root together with
  working PHP dependencies and server configuration. GitHub Pages is historical.
- On 2026-10-15, the existing `web/out/` export was synced to
  `/home/aruptechnologies/public_html` on the VPS. The live `api/` directory
  was preserved because its `contact.php` differs from the export. All six
  public HTML pages, `sitemap.xml`, and `robots.txt` matched the export byte
  for byte after deployment; a CSS asset loaded and the contact endpoint
  still returned 405 for GET. A pre-deploy site backup is in `/root/backups/`.
- Later on 2026-10-15, `site-update-seo-2026-10-15-v3/` was deployed over
  the static site while preserving the live `api/`. All seven pages,
  `sitemap.xml`, `robots.txt`, `about.html`, and `contact.html` matched the
  package byte for byte. A CSS asset returned 200, and the contact endpoint
  returned 405 for GET and 422 for an empty JSON POST. The prior site backup
  is `/root/backups/public_html-before-seo-v3-20261015-112455.tar.gz`.
- The observed production server is nginx. Its actual vhost/rewrite,
  PHP-FPM, security-header, and secret configuration are outside this
  repository and have not been inspected. Do not treat `web/public/.htaccess`
  as active nginx configuration.
- Static export cannot provide Next.js server actions, runtime API routes,
  dynamic rendering, or runtime image optimization. The contact PHP endpoint
  is handled separately by the host.
- The live sitemap now lists seven canonical `www` URLs. Connected Search
  Console data previously confirmed the six-route sitemap was submitted
  with no errors. Direct inspection of the owner's
  signed-in Page indexing details on 2026-10-15 confirmed all six intended
  live canonical routes in the indexed list as of the report's 2026-10-09
  update. The 11 excluded URLs are origin/HTTP variants, three assets, two
  old `contact.html` variants, and an old `about.html` 404. See the audit's
  `INDEXING-FOLLOWUP.md` for the exact list.

## Open verification and hosting work

1. Remove public access to `/.htaccess` or omit it from the nginx deployment,
   and configure the intended security headers in nginx. Check the effective
   vhost rather than assuming Apache directives apply.
2. After publishing the new AI/workflow page, inspect its URL in Search
   Console and monitor Page indexing. The six existing intended routes were
   verified indexed as of the 2026-10-09 report update.
3. Add testimonials only after obtaining real approved quotes. Placeholder
   testimonial data is intentionally not rendered.
4. Clean up unused mockups, dormant components, and old deployment archives
   only as a separate deliberate task.

## Workflow for future work

1. Read `AGENTS.md`, this handoff, `PRODUCT.md`, `DESIGN.md`, and
   `design/brand.md` before changing the website.
2. Before writing or modifying frontend code, invoke the smallest applicable
   Impeccable command as required by `AGENTS.md`.
3. For frontend changes, build, run the relevant Impeccable checks, inspect
   desktop and mobile, check reduced motion and important assets, then verify
   direct production routes after deployment.
4. Update both copies of this handoff when architecture, deployment, or
   production behavior changes. Historical detail is preserved in the dated
   archives; keep current-state claims here tied to evidence.






- On 2026-10-31, a UI hardening pass added horizontal overflow protection, stable scrollbar space, and wrapping image captions for the service and Beosam layouts. The export was rebuilt and deployed after a second dated backup.
- On 2026-10-31, a site-wide type scale pass reduced oversized hero and section heading clamps, tightened tracking, and improved line-height for service, work, home, and supporting pages. The live SEO and Beosam pages were rechecked after deployment.

- On 2026-10-31, a site-wide semantic type lock was added for H1, H2, H3, body, and animated display copy so new page-specific classes cannot reintroduce oversized or inconsistent text.


- On 2026-10-31, the shared service detail template was expanded with service-specific problem framing, deliverables, process, proof labels, engagement expectations, related links, and CTA data. pnpm build passed for all six exported service routes.


- On 2026-10-31, the service-page polish pass added six visual pattern treatments, expanded each FAQ set to five questions, and made the embedded contact prompt service-specific. The static build and Impeccable detector passed.
