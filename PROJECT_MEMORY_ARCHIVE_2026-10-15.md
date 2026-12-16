# Arup Technologies Project Memory

## SEO FOUNDATION PASS — 2026-09-11

The local export now includes server-rendered canonical metadata, page-specific
Open Graph and Twitter metadata, Organization/WebSite JSON-LD, route-level
page schema, and generated `robots.txt` plus `sitemap.xml` for the six public
routes. The build and Impeccable detectors pass. Deployment still needs
one-hop apex/HTTP origin redirects and publication of the generated `out/`
contents before Search Console sitemap submission.

## Active hosting and navigation handoff — 2026-08-03

The application targets root-hosted static hosting, not GitHub Pages.
`next.config.ts` uses `output: "export"`, trailing slashes, and unoptimized
images, but has no repository `basePath` or `assetPrefix`. The GitHub Pages
deployment workflow remains removed. `pnpm build` generates the deployable
website in `out/`; upload its contents to the hosting document root.

Navbar navigation is hardened for same-route clicks and service hash links.
Every internal navbar click closes the mobile menus; a click on the current
route scrolls to the top; and a click on a hash on the current route scrolls to
the matching section while updating the URL. Navbar scrolling is coordinated
with Lenis when the desktop enhancement is active, and mobile service links
resolve to the visible `-mobile` sections rather than hidden desktop anchors.
Cross-route links continue to use Next.js client navigation.

The authoritative detailed project memory is maintained at
`D:\arup technlogoies\PROJECT_MEMORY.md` in the local workspace. This repository
copy records the deployment-critical facts so the project remains recoverable
when cloned elsewhere.

## Pending Home Work redesign specification — 2026-08-01

The workspace-level `specs/work-experience/` directory contains the detailed
"Project Cinema" experience, implementation, and content specifications. The
documents propose a six-project Home scroll sequence using GSAP ScrollTrigger
on eligible desktops and a document-flow fallback elsewhere. They are pending
owner approval; no frontend implementation, commit, or deployment has been
performed. The full `/work` archive is explicitly a later phase.

## Current state

- Four routes: `/`, `/services`, `/about`, and `/contact`.
- Stack: Next.js 16 App Router, TypeScript, Tailwind v4, Motion, Lenis, pnpm.
- Visual system: Satoshi, Onyx/Bone, Ember Orange, sharp geometry, route-line
  motion, and generated Arup capability studies.
- Generated assets: the shared studies in `public/generated/` plus six
  optimized Home Services lightbox studies in `public/images/services/`.
- Generated imagery is labeled as an Arup capability study, never client work.
- Home Services now uses the approved Kinetic Lightbox on a Bone canvas: a
  sticky scroll-linked desktop stage with directional wipes and a normal-flow
  stacked mobile layout. The dark capability imagery remains the visual anchor.
- The Kinetic Lightbox redesign is browser-verified and deployed.
- Home Why uses a cinematic three-card layout with the real Arup beliefs and a
  supplied looping CloudFront video in the center card. Mobile stacks the cards;
  reduced motion exposes the underlying static Arup study.
- The Services hero remains unchanged. Immediately after it, the route now uses
  a 600svh pinned vertical 3D cylinder on desktop: synchronized service title
  and progress at left, six supplied video cards at center, and complete service
  information and CTA at right. Mobile uses six stacked video stories. Only the
  active film plays; reduced motion falls back to the static service studies.
- The six 8-second portrait films are stored in `public/videos/services/` with
  stable service-based filenames. Desktop/mobile browser verification found no
  console warnings or horizontal overflow.
- Navbar updated on 2026-07-19: desktop uses an on-brand Services dropdown,
  mobile uses an expandable Services group, the WhatsApp CTA follows the Ember
  pill treatment, and `public/brand/logo-transparent.png` removes the baked-in
  white logo background.
- About redesigned locally on 2026-07-24: an asymmetric image-led hero, a
  cinematic three-stage belief sequence using honest capability-study crops,
  and one connected Bengaluru/Delhi NCR operating map replace the earlier
  split hero, uniform belief rows, and location cards. The belief timeline
  directly adapts Aura's free component `6F4FB` (component-library MCP id
  `396`): centered scroll progress, alternating steps, nodes, and staged
  reveals. The capability explorer adapts `69437` (id `1081`) for the
  data-driven cross-fade and `AA717A` (id `843`) for the perspective thumbnail
  rail. The operating map adapts `300F6A4` (id `221`) for its responsive routed
  topology and `737C88` (id `1747`) for the central network glyph.
  Desktop/mobile browser checks pass with no console warnings or horizontal
  overflow. The GitHub Pages base-path production build also passes. Not yet
  deployed.
- Contact redesigned locally on 2026-07-25. The standalone route directly
  adapts Aura `1B7D6F` (MCP id `1777`) for its oversized hero/channel grid,
  `41B4AD` (id `151`) for service and goal selection, `320EFD` (id `678`) for
  the responsive inquiry structure, and `B023783` (id `1826`) for the closing
  contact-status bar. The homepage's embedded contact section is unchanged.
  The static `mailto:` behavior is preserved. Production build, all three
  Impeccable scans, and desktop/mobile browser checks pass. Not yet deployed.
- Favicons added on 2026-07-22: a compact Onyx/Bone geometric "A" mark with one
  Ember triangular accent. The icon set is available through Next's `app/`
  metadata conventions and mirrored under `public/brand/`; metadata and the
  web app manifest use base-path-safe URLs.
- Final Services refinements: rotating cards never use blur; their vertical
  spacing is viewport-relative so inactive cards do not intersect the active
  card; the card title sits over a restrained dark header wash. The Ember
  underline under “team.” in the Services hero was removed while preserving the
  headline and entrance animation.
- Deployed baseline commit: `8fa0d41` (`Redesign services with cinematic video
  carousel`). GitHub Pages workflow run `29635128254` succeeded and the live
  Services route plus all six MP4 assets were verified publicly.
- The local development server was stopped on 2026-07-18 at the user's request;
  port 3000 was confirmed released.
- GitHub Pages URL: `https://arpit11-ops.github.io/arup-technologies/`.
- Repository: `https://github.com/Arpit11-ops/arup-technologies`.
- Deployment workflow: `.github/workflows/deploy-pages.yml`.
- Every push to `main` deploys automatically.

## Hosting rules

- The site uses Next.js static export. There is no runtime server.
- Keep `output: "export"`, `trailingSlash`, and the Pages base-path handling in
  `next.config.ts` unless hosting changes.
- Use `assetPath()` from `lib/utils.ts` for public asset URLs.
- The contact form validates locally and posts to `public/api/contact.php`,
  which delivers through authenticated Zoho SMTP to
  `contact@aruptechnologies.com`. Hosting supplies the Zoho app password as
  `ARUP_ZOHO_SMTP_PASSWORD`; the credential is never committed.
- Do not add server actions or API routes while deploying to GitHub Pages.

## Required workflow

- Before any frontend edit, invoke the applicable Impeccable command described
  in the parent workspace `AGENTS.md`.
- Respect `prefers-reduced-motion` and preserve keyboard/focus behavior.
- Run `pnpm build` and a base-path build before deployment changes.
- Verify desktop/mobile, image loading, route paths, and horizontal overflow.

## Known launch items

1. WhatsApp CTA configured in `lib/utils.ts` on 2026-07-25.
2. Configure `ARUP_ZOHO_SMTP_PASSWORD` on HostingRaja, deploy the SMTP endpoint,
   and run one controlled inquiry to confirm Zoho delivery.
3. Add testimonials only when real, approved quotes are available.

## Core decisions not to reverse casually

- Arup Blue is retired; Ember Orange is the signal accent.
- Do not restore real-work screenshots as dominant hero/service imagery without
  explicit user approval.
- Avoid template-agency visuals, fake proof, purple gradients, glassmorphism,
  nested cards, bouncing motion, and editorial cream/serif styling.
- Keep the exact supplied ARUP TECHNOLOGIES logo and self-hosted Satoshi fonts.

## Handoff note (2026-07-18 final)

The implementation through commit `8fa0d41` is deployed. It includes warmed
Bone (`#f5f1eb`), the hero route network and fold/typography fixes, the Process
scroll scrub, reversible Why belief scrub, footer ARUP watermark, restrained
magnetic WhatsApp CTAs, the cinematic Why cards, and the final Services video
cylinder. The animation roadmap in `..\plans\animation-enhancements.md` is
historical context; inspect current code before treating an item as unfinished.
The local dev server is intentionally stopped.

Last verified: 2026-07-18.

## Local work update (2026-07-31)

Home now has an image-led Selected Work section and the static export includes
`/work`. Both follow the approved Impeccable “Project Relay” direction (seed
`e8e54f33`). The work set contains NoMoreChemFear, PICL, Content Studio, grouped
Campaign Creative, and Beosam. Beosam is accurately labeled as ongoing Shopify
maintenance for a store built by another team. The owner confirmed permission
to display this work publicly. This update is implemented locally and still
requires deployment.

The same local update was refined after viewport review: Home now uses an
expandable desktop project gallery whose active panel reveals the complete
image, while `/work` renders all website and campaign media from their real
dimensions instead of shared crop ratios.

## Local work update (2026-08-03)

The `/work` route now uses the user-approved Editorial Archive direction based
on Aura component #2556. It presents all 13 confirmed project records with
All, Websites, Software, Marketing, and Commerce operations filters. Every
project image container is exactly 16:10; desktop cards use a positional offset
without changing frame dimensions, and mobile returns to a single aligned
column. Four large PNG website captures now have optimized WebP derivatives.
Unconfirmed live links and unsupported outcome claims remain unpublished.

The static production build passes. Browser verification confirmed 13 cards,
one 1.6 media ratio across every card, correct Software filter results, no
390px horizontal overflow, and zero console errors. The Impeccable source
detector returned no findings. This work remains local and is not deployed.

## Local surface-system update (2026-08-03)

The repeated two-axis grid backgrounds were removed site-wide. The replacement
uses two intentionally separate primitives rather than stacking the same effect
everywhere: large Ember spotlights on hero, archive, capability, and belief
surfaces; sparse contour geometry on route, process, cinematic, and technical
surfaces. The Home Services spotlight escapes the 1600px content container and
uses a full-viewport layer, eliminating the hard vertical cutoff visible in the
first implementation. Spotlight and contour treatments are never combined in
that section, preventing the background language from feeling repetitive.

Desktop and 390px browser renders were inspected. The Services spotlight fades
continuously to both viewport edges, Process contains contours with no spotlight,
mobile has no horizontal overflow, and browser console errors are zero. Static
production build, `git diff --check`, and the Impeccable layout detector pass.
This surface update remains local and is not deployed.
